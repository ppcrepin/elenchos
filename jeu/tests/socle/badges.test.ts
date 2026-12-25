// Le dimanche soir et les badges rares, servis par le serveur (lot 3 du jeu entier ; règles 14 et 18 ; CONTRAT.md,
// 2.9, étapes 4 et 6 ; src/serveur/badges.ts, src/serveur/routes/revelation.ts), sur une base d'essai et par le vrai
// serveur HTTP :
// - Le Pas de Côté (règle 14, comme J8 de regles.md) : dix arbitrages nets d'un côté, puis un contraire ; annoncé dans
//   chacun des cercles du titulaire, après les auteurs, à plusieurs le même soir ; neuf ne suffisent pas, l'entrée compte ;
//   seulement entre les membres de la fermeture ; écrit une fois, même par deux lectures en même temps ; puis il vit comme
//   un titre (Le Cercle) ; une correction après coup ne le change pas, une correction d'avant l'empêche ; figé par le
//   planificateur dans un cercle où personne n'a ouvert la révélation ; effacé au départ de son titulaire ;
// - Le Sans-Faute (règle 14) : le dimanche, avant les titres, à un ou plusieurs titulaires ; une passe ou quatre jours
//   suffisent à le manquer ; figé à 18h11 avec les titres, une fois ; ensuite, les comptes peuvent changer : il reste ;
//   au départ de son titulaire, il reste sous « un ancien membre » et n'a plus d'étape ;
// - les tempéraments (règle 13 ; lot 1) se figent dans la même prise, une fois ; s'ils échouent (une réponse qui ne
//   s'ouvre pas), les titres se figent quand même, et le journal reçoit une ligne, sans identifiant ;
// - l'ordre des étapes : les auteurs, puis cercle par cercle Le Pas de Côté et Le Sans-Faute, puis les titres de chaque
//   cercle, puis la phrase ;
// - la phrase de la semaine (règle 18) : une tension devenue nette, puis le choix le plus marqué de la semaine par
//   rapport à la lecture du dimanche d'avant ; le portrait encore flou, sans curseur ; pas de phrase quand rien ne
//   s'applique ; jamais une révélation pour la phrase seule ; la lecture gardée (`portrait_dimanche`) dès la première
//   lecture qui montre la révélation, même avant 18h11, puis ses tensions nettes seules ; sans redite le dimanche
//   suivant (Nora, Malik, Hugo : Game design, 23 décembre) ; derrière un point de reprise (un droit retiré) ;
// - les lectures ne changent rien, une fois le dimanche figé ;
// - vu annoncé (`ceQueLeJoueurAVu`, en une lecture ; `aVuLAnnonce` ; Game design, 23 décembre, partie 4 ; D-115 point
//   22) : chaque titre, et la semaine des titres passés, même avec seulement une surprise ou un Sans-Faute ; ce que la
//   révélation annonce l'est pour un joueur quand sa marque atteint la dernière étape qui l'annonce ; la marque ne recule pas (« Revoir ») ; rien avant le 18h
//   du jour, tout au 18h suivant ; ce que sa révélation n'annonce pas, seulement au 18h suivant ;
// - la lecture gardée de la phrase ne recule pas : un dimanche plus ancien, relu, ne remplace pas celle d'un plus
//   récent ; un titulaire parti pendant que le planificateur attend le verrou du cercle n'a pas de Pas de Côté, et le
//   planificateur n'a pas d'erreur ; une lecture qui finit en interblocage ou sur une place effacée se rejoue une fois ;
//   le planificateur rattrape Le Pas de Côté des trois révélations d'avant la dernière ;
// - Le Fidèle (règle 12) : tous les textes que la semaine a eus ; six, après un jour sans texte ; aucun Fidèle dans une
//   semaine sans texte (Game design, 23 décembre, partie 3).
// Textes, joueurs et réponses sont inventés (lot inventé, jamais le vrai lot).

import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { after, before, describe, test } from 'node:test';
import type pg from 'pg';
import { enTransaction, nomRole } from '../../src/base/connexion.ts';
import type { EtapeRevelation, FichierTextes, Revelation, Visage } from '../../src/contrat.ts';
import { F } from '../../src/regles/fraction.ts';
import { curseurDepuis } from '../../src/regles/portrait.ts';
import { b64url, chiffrerReponse } from '../../src/serveur/crypto.ts';
import { ajouterJours, instantParis } from '../../src/serveur/horloge.ts';
import { creerJournal } from '../../src/serveur/journal.ts';
import { typographier } from '../../src/serveur/phrases.ts';
import { curseurAffiche } from '../../src/serveur/routes/entree.ts';
import { membresDuCercle, sousLesVisages, titresPassesDuCercle } from '../../src/serveur/routes/cercles.ts';
import { creerRevelation, figerLesPasDeCoteEnAttente, figerLesTitresEnAttente, tirageDuServeur, vuALaDemande, type Annonce, type VuALaDemande } from '../../src/serveur/routes/revelation.ts';
import { ouvrirSession } from '../../src/serveur/sessions.ts';
import { importerLot } from '../../src/serveur/textes.ts';
import { lotInvente } from '../../outils/lot-invente.ts';
import { baseDeTest, CLE_REPONSES_TEST, commeJoueur, nouveauJoueur, type BaseDeTest, type Joueur } from './aides.ts';
import { lecturesSansEffet } from './aides-lectures.ts';
import { ADRESSE_PUBLIQUE, serveurDeTest, type ServeurDeTest } from './aides-serveur.ts';

/** `GET /api/revelation` est lue par une page de la porte web de cette version (CONTRAT.md, partie 12, C3) : un écran
 *  qui sait dessiner la phrase de la semaine sans curseur (`connaitPhraseSansCurseur`). Une application ou une page
 *  d'avant ne la reçoit pas : phrase-semaine.test.ts, « une application d'avant… ». */
const ENTETES_WEB = { 'elenchos-porte': 'web', 'elenchos-ecrans': '1', 'sec-fetch-site': 'same-origin' } as const;
const PAR_LA_PORTE = (chemin: string) => (chemin === '/api/revelation' ? { origine: ADRESSE_PUBLIQUE, entetes: ENTETES_WEB } : {});

// ------------------------------------------------------------------------------------------------------------------
// Le décor : le texte de rang k (« T{k+3} ») est celui du jour P + k. T04 à T17 portent tous sur sécurité / liberté
// (s = 0, comme K dans J8 : R1 pour, sécurité ; R2 pour, sans pôle ; R3 contre, liberté ; R4 contre, sans pôle).

const P = '2026-10-17';
const JOUR = (n: number) => { const d = new Date(`${P}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const T = (rang: number) => `T${String(rang + 3).padStart(2, '0')}`;
const A_PARIS = (jour: string, h: number, m = 0, s = 0) => new Date(instantParis(jour, h, m).getTime() + s * 1000);
const DIMANCHE_1 = JOUR(8); // 25 octobre : révèle T10
const JEUDI = JOUR(12); // 29 octobre : révèle T14
const VENDREDI = JOUR(13);
const DIMANCHE_2 = JOUR(15); // 1er novembre : révèle T17
const LUNDI = JOUR(16);

/** Sécurité, un arbitrage net (Favorable · R1) ; liberté, un arbitrage net (Défavorable · R3). */
const SECURITE = { position: 4, raison: 1 } as const;
const LIBERTE = { position: 2, raison: 3 } as const;
const rangs = (de: number, a: number) => Array.from({ length: a - de + 1 }, (_x, i) => de + i);

/** Les réponses de chacun, par rang de texte (l'entrée : « T01 »). */
const REPONSES: Record<string, readonly [string, { position: number; raison: number }][]> = {
  // Dix sécurités, puis une liberté à T14 : Le Pas de Côté, révélé jeudi (comme Paul dans J8).
  Thomas: [...rangs(1, 10).map((k) => [T(k), SECURITE] as [string, typeof SECURITE]), [T(11), LIBERTE]],
  Ines: [...rangs(1, 10).map((k) => [T(k), SECURITE] as [string, typeof SECURITE]), [T(11), LIBERTE]],
  Paul: [...rangs(1, 10).map((k) => [T(k), SECURITE] as [string, typeof SECURITE]), [T(11), LIBERTE]],
  // Neuf sécurités et l'entrée : dix, l'entrée comprise (règle 14).
  Lea: [['T01', SECURITE], ...rangs(2, 10).map((k) => [T(k), SECURITE] as [string, typeof SECURITE]), [T(11), LIBERTE]],
  // Neuf sécurités, sans l'entrée : c = 2/13, pas assez net (« au moins dix arbitrages nets d'un même côté »).
  Hugo: [...rangs(2, 10).map((k) => [T(k), SECURITE] as [string, typeof SECURITE]), [T(11), LIBERTE]],
  // Treize sécurités, puis une liberté à T17 : Le Pas de Côté, révélé le dimanche 1er novembre.
  Marie: [...rangs(1, 13).map((k) => [T(k), SECURITE] as [string, typeof SECURITE]), [T(14), LIBERTE]],
  // Huit sécurités, net le 25 octobre, puis une seule réponse la semaine d'après : pas de phrase (règle 18, forme 4).
  Zoe: [...rangs(1, 8).map((k) => [T(k), SECURITE] as [string, typeof SECURITE]), [T(14), SECURITE]],
  Yann: [[T(11), SECURITE]],
  // Une seule réponse : le portrait encore flou (règle 18, forme 3).
  Xavier: [[T(14), SECURITE]],
  Uma: [[T(11), SECURITE]],
};

async function poserLesTextes(base: BaseDeTest): Promise<void> {
  const lot: FichierTextes = lotInvente({ premierJour: P });
  const r = await importerLot(base.module('proprietaire'), {
    octets: Buffer.from(JSON.stringify(lot)), confirmations: new Set(), premierJour: P, maintenant: new Date('2026-10-01T08:00:00Z'), enLigne: false,
  });
  assert.equal(r.issue, 'importe');
  for (const k of rangs(1, 14)) {
    const l = (await base.admin.query<{ contenu: Record<string, any> }>('SELECT contenu FROM texte WHERE id = $1', [T(k)])).rows[0];
    assert.ok(l);
    const c = l.contenu;
    (['pour', 'pour', 'contre', 'contre'] as const).forEach((cote, i) => { c.raisons[i].cote = cote; c.raisons[i].pole = [0, 'aucun', 1, 'aucun'][i]; });
    c.ordreRaisons = ['r1', 'r2', 'r3', 'r4'];
    c.titre = `Texte ${k}`;
    await base.admin.query("UPDATE texte SET tension = 'S', sens = 0, contenu = $2 WHERE id = $1", [T(k), JSON.stringify(c)]);
  }
}

type Etape<K extends EtapeRevelation['type']> = Extract<EtapeRevelation, { type: K }>;

describe('le dimanche soir : Le Pas de Côté, Le Sans-Faute, la phrase de la semaine (lot 3)', () => {
  let base: BaseDeTest;
  let s: ServeurDeTest;
  const J: Record<string, Joueur> = {};
  const FAMILLE = { id: '00000000-0000-4000-8000-0000000f3a01', nom: 'Famille-B3' };
  const AMIS = { id: '00000000-0000-4000-8000-0000000a3a02', nom: 'Amis-B3' };
  const AUTRE = { id: '00000000-0000-4000-8000-0000000b3a03', nom: 'Autre-Q8' };
  const NOUVEAU = { id: '00000000-0000-4000-8000-0000000c3a04', nom: 'Nouveau-Q8' };
  const membres = new Map<string, string>();
  const jetons = new Map<string, string>();

  const n = (nom: string) => J[nom] as Joueur;
  const membre = (cercle: string, nom: string) => membres.get(`${cercle}:${nom}`) as string;
  const visage = (cercle: string, nom: string): Visage => ({ id: membre(cercle, nom), pseudo: n(nom).pseudo, rond: n(nom).rond });
  const appel = async (nom: string, methode: 'GET' | 'POST', chemin: string, corps?: unknown) => {
    let jeton = jetons.get(nom);
    if (!jeton) {
      jeton = await enTransaction(base.module('comptes'), {}, (c) =>
        ouvrirSession(c, s.config.secretSession as Buffer, n(nom).id, new Date('2027-03-01T00:00:00Z')));
      jetons.set(nom, jeton);
    }
    return s.demande(methode, chemin, { jeton, ...(corps === undefined ? {} : { corps }), ...PAR_LA_PORTE(chemin) });
  };
  const revelation = async (nom: string): Promise<Revelation> => {
    const r = await appel(nom, 'GET', '/api/revelation');
    assert.equal(r.statut, 200, r.texte);
    return r.json.donnees as Revelation;
  };
  const ids = (r: Revelation) => r.etapes.map((e) => e.id);
  const badge = (cercle: { id: string; nom: string }, sorte: 'pas_de_cote' | 'sans_faute', noms: readonly string[]): Etape<'badge'> => ({
    id: `b-${cercle.id}-${sorte}`, type: 'badge', badge: sorte, cercle, titulaires: noms.map((x) => visage(cercle.id, x)),
  });
  const badges = (r: Revelation) => r.etapes.filter((e): e is Etape<'badge'> => e.type === 'badge');
  const phrase = (r: Revelation) => r.etapes.find((e): e is Etape<'phrase_semaine'> => e.type === 'phrase_semaine') ?? null;
  const enOrdre = <X>(l: X[]): X[] => l.sort((a, b) => (JSON.stringify(a) < JSON.stringify(b) ? -1 : 1));
  const titresEnBase = async (cercle: string, jour: string) => enOrdre((await base.admin.query<{ sorte: string; membre: string | null; texte: string | null }>(
    'SELECT sorte, membre_id AS membre, texte_id AS texte FROM titre WHERE cercle_id = $1 AND jour = $2', [cercle, jour])).rows);
  const lectureGardee = async (nom: string) => (await base.admin.query<{ jour: string; nettes: number }>(
    'SELECT jour::text AS jour, nettes FROM portrait_dimanche WHERE joueur_id = $1', [n(nom).id])).rows;
  const fideleYannDe = () => ({ id: `t-${AUTRE.id}-fidele`, type: 'titre', cercle: AUTRE, titre: 'fidele', titulaires: [visage(AUTRE.id, 'Yann')] });
  const pasDeCoteEnBase = (cercle: string, noms: readonly string[], texte: string) =>
    enOrdre(noms.map((x) => ({ sorte: 'pas_de_cote', membre: membre(cercle, x) as string | null, texte: texte as string | null })));
  async function comptes(cercle: string, nom: string, c: { points?: number; jours?: number; erreurs?: number; passes?: number }): Promise<void> {
    await base.admin.query(
      `INSERT INTO compte_semaine (cercle_id, membre_id, semaine, points, raisons_trouvees, tentatives_subies, erreurs_subies, jours_avec_cartes,
         erreurs_faites, passes_faites, textes_repondus) VALUES ($1, $2, $3, $4, 0, 0, 0, $5, $6, $7, 0)
       ON CONFLICT (membre_id, semaine) DO UPDATE SET points = $4, jours_avec_cartes = $5, erreurs_faites = $6, passes_faites = $7`,
      [cercle, membre(cercle, nom), DIMANCHE_2, c.points ?? 0, c.jours ?? 0, c.erreurs ?? 0, c.passes ?? 0]);
  }

  before(async () => {
    base = await baseDeTest('roles');
    await poserLesTextes(base);
    await base.module('proprietaire').query('INSERT INTO carte_accord (version, empreinte, nouvel_accord) VALUES (1, $1, true)', ['c'.repeat(64)]);
    for (const [nom, rond] of [['Thomas', 'T'], ['Marie', 'M'], ['Hugo', 'H'], ['Ines', 'I'], ['Paul', 'P'], ['Lea', 'L']] as const) {
      J[nom] = await nouveauJoueur(base, `${nom}-B3`, rond);
    }
    for (const [nom, rond] of [['Zoe', 'Z'], ['Yann', 'Y'], ['Xavier', 'X'], ['Uma', 'U'], ['Vic', 'V'], ['Wanda', 'W']] as const) {
      J[nom] = await nouveauJoueur(base, `${nom}-Q8`, rond);
    }
    s = await serveurDeTest(base, A_PARIS(JOUR(1), 8), { CLE_REPONSES: b64url(CLE_REPONSES_TEST), VOIE_WEB: 'oui' });
    const placer = async (cercle: { id: string; nom: string }, noms: readonly string[], arrivees: readonly Date[]) => {
      await base.admin.query("INSERT INTO cercle (id, intitule, entree_1, entree_2, entree_3) VALUES ($1, $2, 'T01', 'T02', 'T03')", [cercle.id, cercle.nom]);
      for (const [i, nom] of noms.entries()) {
        const r = await base.admin.query<{ id: string }>(
          'INSERT INTO membre (id, cercle_id, joueur_id, rond, createur, arrive_le) VALUES (gen_random_uuid(), $1, $2, $3, $4, $5) RETURNING id',
          [cercle.id, n(nom).id, n(nom).rond, i === 0, arrivees[i]]);
        membres.set(`${cercle.id}:${nom}`, (r.rows[0] as { id: string }).id);
      }
    };
    const debut = (i: number, h = 8) => new Date(Date.UTC(2026, 9, 5, h, 0, i));
    await placer(FAMILLE, ['Thomas', 'Marie', 'Hugo', 'Ines', 'Paul'], [0, 1, 2, 3, 4].map((i) => debut(i)));
    await placer(AMIS, ['Lea', 'Marie', 'Paul'], [0, 1, 2].map((i) => debut(i, 9)));
    await placer(AUTRE, ['Zoe', 'Yann', 'Xavier'], [0, 1, 2].map((i) => debut(i, 10)));
    // Paul entre dans « Nouveau » le jeudi à 10h : T14 est fermé depuis la veille à 18h.
    await placer(NOUVEAU, ['Uma', 'Vic', 'Wanda', 'Paul'], [debut(0, 11), debut(1, 11), debut(2, 11), A_PARIS(JEUDI, 10)]);
    for (const [nom, liste] of Object.entries(REPONSES)) {
      for (const [texte, r] of liste) {
        await base.admin.query('INSERT INTO reponse (joueur_id, texte_id, moment, chiffre, consentement_id) VALUES ($1, $2, $3, $4, $5)',
          [n(nom).id, texte, texte === 'T01' ? 'entree' : 'jour', chiffrerReponse(CLE_REPONSES_TEST, n(nom).id, texte, r as never), n(nom).consentement]);
      }
    }
  });
  after(async () => {
    await s?.fin();
    await base?.fin();
  });

  // ----------------------------------------------------------------------------------------------------------------

  test('le dimanche 25 octobre : une tension devenue nette (règle 18, forme 1), et sa lecture gardée dès sa première lecture, à 18h05', async () => {
    s.horloge.regler(A_PARIS(DIMANCHE_1, 18, 5));
    const avant = await revelation('Marie');
    // Huit sécurités (T04 à T11) : net, alors qu'au dimanche d'avant (T04 seul), il ne l'était pas.
    const attendue = { id: 'phrase', type: 'phrase_semaine', phrase: typographier('Entre sécurité et liberté, tu choisis le plus souvent la sécurité.'),
      curseur: curseurAffiche('S', curseurDepuis(8, 0)) };
    assert.deepEqual(avant.etapes.map((e) => e.type), ['vote', 'auteurs', 'phrase_semaine']);
    assert.deepEqual(phrase(avant), attendue);
    assert.equal(attendue.curseur.net, true);
    // La première lecture qui montre la révélation garde la ligne, même avant 18h11 (second tour, constat 1).
    assert.deepEqual(await lectureGardee('Marie'), [{ jour: DIMANCHE_1, nettes: 1 }], 'sécurité / liberté, premier bit');
    s.horloge.regler(A_PARIS(DIMANCHE_1, 18, 11));
    assert.deepEqual(phrase(await revelation('Marie')), attendue);
    assert.deepEqual(await lectureGardee('Marie'), [{ jour: DIMANCHE_1, nettes: 1 }]);
    // Relue le même soir, la phrase reste la même : la lecture gardée porte ce dimanche, la phrase se refait sur celle d'avant.
    s.horloge.regler(A_PARIS(DIMANCHE_1, 22));
    assert.deepEqual(phrase(await revelation('Marie')), attendue);
    assert.deepEqual(await lectureGardee('Marie'), [{ jour: DIMANCHE_1, nettes: 1 }]);
  });

  test('jeudi : Le Pas de Côté, après les auteurs, dans chaque cercle du titulaire ; à trois, à deux ; jamais avant 18h', async () => {
    s.horloge.regler(A_PARIS(JEUDI, 17, 59, 59));
    const veille = await revelation('Marie');
    assert.equal(badges(veille).length, 0);
    assert.ok(!JSON.stringify(veille).includes('pas_de_cote'));
    assert.deepEqual(await titresEnBase(FAMILLE.id, JEUDI), []);

    // À 18h05, trois lectures en même temps : le Pas de Côté de chaque cercle ne s'écrit qu'une fois.
    s.horloge.regler(A_PARIS(JEUDI, 18, 5));
    const [m, p, t] = await Promise.all([revelation('Marie'), revelation('Paul'), revelation('Thomas')]);
    const famille = badge(FAMILLE, 'pas_de_cote', ['Thomas', 'Ines', 'Paul']);
    const amis = badge(AMIS, 'pas_de_cote', ['Lea', 'Paul']);
    assert.deepEqual(ids(m), ['vote', 'auteurs', famille.id, amis.id]);
    assert.deepEqual(badges(m), [famille, amis]);
    // Paul, dans « Nouveau » depuis ce matin, ne l'y reçoit pas : T14 s'est répondu sans lui (CONTRAT.md, partie 3).
    assert.deepEqual(badges(p), [famille, amis]);
    assert.deepEqual(badges(t), [famille]);
    assert.deepEqual(await titresEnBase(FAMILLE.id, JEUDI), pasDeCoteEnBase(FAMILLE.id, ['Thomas', 'Ines', 'Paul'], T(11)));
    assert.deepEqual(await titresEnBase(AMIS.id, JEUDI), pasDeCoteEnBase(AMIS.id, ['Lea', 'Paul'], T(11)));
    // Hugo, neuf sécurités seulement : rien. Relue, la révélation est la même, et rien ne s'écrit de plus.
    assert.ok(!JSON.stringify(badges(await revelation('Hugo'))).includes(n('Hugo').pseudo));
    s.horloge.regler(A_PARIS(JEUDI, 23));
    assert.deepEqual(badges(await revelation('Marie')), [famille, amis]);
    assert.equal((await titresEnBase(FAMILLE.id, JEUDI)).length, 3);
    assert.equal((await titresEnBase(AMIS.id, JEUDI)).length, 2);
  });

  test('jeudi, la ligne rouge : rien dans un autre cercle, ni dans un cercle où le titulaire est arrivé après la fermeture', async () => {
    s.horloge.regler(A_PARIS(JEUDI, 18, 30));
    const y = await revelation('Yann');
    assert.deepEqual(ids(y), ['vote', 'auteurs']);
    const u = await revelation('Uma');
    assert.deepEqual(ids(u), ['vote', 'auteurs']);
    for (const r of [y, u]) {
      const x = JSON.stringify(r);
      for (const mot of ['-B3', FAMILLE.id, AMIS.id]) assert.ok(!x.includes(mot), mot);
    }
    assert.deepEqual(await titresEnBase(NOUVEAU.id, JEUDI), []);
  });

  test('la marque restée sur Le Pas de Côté d’un cercle quitté puis retrouvé le même soir cède aux badges des autres cercles ; celle d’un Pas de Côté encore montré garde son rang (troisième tour, C ; quatrième tour, H)', async () => {
    // Quentin : dix sécurités, puis une liberté à T14, comme Thomas : Le Pas de Côté, révélé jeudi, dans P0, P1 et P2. Rina,
    // qui a répondu à T14, est arrivée dans P0, puis dans P1, puis dans P2.
    const P0 = { id: '00000000-0000-4000-8000-0000000c4c00', nom: 'P0-T3' };
    const P1 = { id: '00000000-0000-4000-8000-0000000a4c01', nom: 'P1-T3' };
    const P2 = { id: '00000000-0000-4000-8000-0000000b4c02', nom: 'P2-T3' };
    for (const [nom, rond] of [['Rina', 'R'], ['Quentin', 'Q']] as const) J[nom] ??= await nouveauJoueur(base, `${nom}-T3`, rond);
    const places = new Map<string, string>();
    const entrer = async (k: { id: string }, nom: string, arrivee: Date) => {
      const r = await base.admin.query<{ id: string }>(
        'INSERT INTO membre (id, cercle_id, joueur_id, rond, createur, arrive_le) VALUES (gen_random_uuid(), $1, $2, $3, false, $4) RETURNING id',
        [k.id, n(nom).id, n(nom).rond, arrivee]);
      places.set(`${k.id}:${nom}`, (r.rows[0] as { id: string }).id);
    };
    const repondre = async (nom: string, l: readonly (readonly [number, typeof SECURITE | typeof LIBERTE])[]) => {
      for (const [k, x] of l) {
        await base.admin.query("INSERT INTO reponse (joueur_id, texte_id, moment, chiffre, consentement_id) VALUES ($1, $2, 'jour', $3, $4)",
          [n(nom).id, T(k), chiffrerReponse(CLE_REPONSES_TEST, n(nom).id, T(k), x as never), n(nom).consentement]);
      }
    };
    const rev = creerRevelation({ pools: { jeu: base.module('jeu'), comptes: base.module('comptes'), envoi: base.module('envoi') },
      config: s.config, verificateur: null, journal: creerJournal(() => {}), gardeDesBadges: null, estCoupe: () => false });
    const b = (k: { id: string }) => `b-${k.id}-pas_de_cote`;
    const badgesMontres = async () => ids(await revelation('Rina')).filter((x) => x.startsWith('b-'));
    const signal = async (id: string) =>
      assert.deepEqual((await appel('Rina', 'POST', '/api/revelation/etape', { etape: id, jour: JEUDI })).json.donnees, { note: true });
    const marque = async () => (await base.admin.query<{ etape: string }>(
      'SELECT etape FROM reprise_revelation WHERE joueur_id = $1 AND jour = $2', [n('Rina').id, JEUDI])).rows[0]?.etape;
    try {
      for (const [i, k] of [P0, P1, P2].entries()) {
        await base.admin.query("INSERT INTO cercle (id, intitule, entree_1, entree_2, entree_3) VALUES ($1, $2, 'T01', 'T02', 'T03')", [k.id, k.nom]);
        await entrer(k, 'Rina', new Date(Date.UTC(2026, 9, 5, 14, i)));
        await entrer(k, 'Quentin', new Date(Date.UTC(2026, 9, 5, 15, i)));
      }
      await repondre('Quentin', [...rangs(1, 10).map((k) => [k, SECURITE] as const), [11, LIBERTE]]);
      await repondre('Rina', [[11, SECURITE]]);
      s.horloge.regler(A_PARIS(JEUDI, 18, 30));
      assert.deepEqual(await badgesMontres(), [b(P0), b(P1), b(P2)]);
      await signal(b(P1));
      // Elle quitte P1, et y revient le même soir : arrivée après la fermeture de T14, rien de P1 ne se montre plus, et P1
      // passe au dernier rang.
      await commeJoueur(base, n('Rina').id, (c) => c.query('DELETE FROM membre WHERE id = $1', [places.get(`${P1.id}:Rina`)]), undefined, A_PARIS(JEUDI, 18, 35));
      await entrer(P1, 'Rina', A_PARIS(JEUDI, 18, 36));
      const t = A_PARIS(JEUDI, 18, 37);
      s.horloge.regler(t);
      assert.deepEqual(await badgesMontres(), [b(P0), b(P2)]);
      await signal(b(P2));
      // Avant : la marque restait sur P1, et Le Pas de Côté de P2, montré, n'était jamais vu.
      assert.equal(await marque(), b(P2));
      // Un signal en désordre (deux « Suivant » rapides) : Le Pas de Côté de P0, d'un rang plus bas et encore montré. Celui
      // de P2, montré lui aussi, garde son rang : la marque ne recule pas (quatrième tour, H).
      await signal(b(P0));
      assert.equal(await marque(), b(P2), 'la marque ne recule pas');
      const vu = await commeJoueur(base, n('Rina').id, (c) => rev.ceQueLeJoueurAVu(c, n('Rina').id, t), undefined, t);
      assert.equal(vu.annonce(P2.id, JEUDI, 'pas_de_cote'), true);
    } finally {
      await base.admin.query('DELETE FROM reprise_revelation WHERE joueur_id = $1', [n('Rina').id]);
      await base.admin.query('DELETE FROM reponse WHERE joueur_id = ANY ($1::uuid[])', [[n('Rina').id, n('Quentin').id]]);
      await base.admin.query('DELETE FROM cercle WHERE id = ANY ($1::uuid[])', [[P0.id, P1.id, P2.id]]);
    }
  });

  test('vendredi : il vit comme un titre, sous le visage dans Le Cercle, une fois vu annoncé, ou au 18h suivant (D-115 point 22)', async () => {
    const sousLesVisages = async (quand: Date) => {
      s.horloge.regler(quand);
      const r = await appel('Marie', 'POST', '/api/cercle/voir', { cercle: FAMILLE.id });
      assert.equal(r.statut, 200, r.texte);
      const sous = (nom: string) => r.json.donnees.membres.find((x: { visage: Visage }) => x.visage.id === membre(FAMILLE.id, nom)).distinctions;
      return ['Thomas', 'Marie', 'Hugo', 'Ines', 'Paul'].map(sous);
    };
    const etape = async (id: string) => assert.deepEqual((await appel('Marie', 'POST', '/api/revelation/etape', { etape: id })).json.donnees, { note: true });
    const oublierLaMarque = () => base.admin.query('DELETE FROM reprise_revelation WHERE joueur_id = $1 AND jour = $2', [n('Marie').id, JEUDI]);
    const montre = [['pas_de_cote'], [], [], ['pas_de_cote'], ['pas_de_cote']];
    const rien = [[], [], [], [], []];
    await oublierLaMarque();
    try {
      // Marie n'a pas ouvert sa révélation de jeudi : le vendredi matin, rien sous les visages ; arrêtée aux auteurs, non
      // plus ; l'étape du badge affichée, il y est.
      assert.deepEqual(await sousLesVisages(A_PARIS(VENDREDI, 10)), rien, 'pas encore vu annoncé');
      await etape('auteurs');
      assert.deepEqual(await sousLesVisages(A_PARIS(VENDREDI, 10)), rien, 'l’étape d’avant le badge');
      await etape(`b-${FAMILLE.id}-pas_de_cote`);
      assert.deepEqual(await sousLesVisages(A_PARIS(VENDREDI, 10)), montre, 'son étape affichée : vu');
      // Sans la marque : au 18h suivant, le vendredi à 18h, au plus tard.
      await oublierLaMarque();
      assert.deepEqual(await sousLesVisages(A_PARIS(VENDREDI, 17, 59, 59)), rien);
      assert.deepEqual(await sousLesVisages(A_PARIS(VENDREDI, 18)), montre, 'au 18h suivant');
    } finally {
      await oublierLaMarque();
    }
  });

  test('vendredi, « tel qu’il était » : une correction après la révélation ne change rien ; une correction d’avant l’empêche', async () => {
    s.horloge.regler(A_PARIS(VENDREDI, 11));
    const amis = badge(AMIS, 'pas_de_cote', ['Lea', 'Paul']);
    const recalculer = async (retire: string | null) => {
      await base.admin.query("DELETE FROM titre WHERE cercle_id = $1 AND sorte = 'pas_de_cote'", [AMIS.id]);
      await base.admin.query('UPDATE texte SET retire_des_portraits_le = $2 WHERE id = $1', [T(11), retire]);
      return badges(await revelation('Marie')).filter((b) => b.cercle.id === AMIS.id);
    };
    // T14 corrigé ce vendredi (règle 20) : la révélation de jeudi, refaite, rend le même Pas de Côté, et le réécrit.
    assert.deepEqual(await recalculer(VENDREDI), [amis]);
    assert.equal((await titresEnBase(AMIS.id, JEUDI)).length, 2);
    // Contre-épreuve : corrigé jeudi, avant 18h, T14 n'entre plus dans les portraits : pas de Pas de Côté.
    assert.deepEqual(await recalculer(JEUDI), []);
    assert.deepEqual(await titresEnBase(AMIS.id, JEUDI), []);
    // Dans « Famille », il était figé : il reste.
    assert.deepEqual(badges(await revelation('Marie')).map((b) => b.cercle.id), [FAMILLE.id]);
    assert.deepEqual(await recalculer(null), [amis]);
  });

  test('le planificateur fige, avant le 18h suivant, Le Pas de Côté d’un cercle où personne n’a ouvert la révélation', async () => {
    await base.admin.query("DELETE FROM titre WHERE cercle_id = $1 AND sorte = 'pas_de_cote'", [FAMILLE.id]);
    const lignes: string[] = [];
    const journal = creerJournal((x) => lignes.push(x));
    const pools = { jeu: base.module('jeu'), menage: base.module('menage') };
    await figerLesTitresEnAttente({ garde: null, pools, hasard: tirageDuServeur(s.config.secretSession), journal, maintenant: A_PARIS(VENDREDI, 4, 5), cle: CLE_REPONSES_TEST });
    assert.deepEqual(await titresEnBase(FAMILLE.id, JEUDI), pasDeCoteEnBase(FAMILLE.id, ['Thomas', 'Ines', 'Paul'], T(11)));
    // Rejoué : rien de plus ; deux cercles en ont un.
    assert.equal(await figerLesPasDeCoteEnAttente({ garde: null, pools, cle: CLE_REPONSES_TEST, journal, maintenant: A_PARIS(VENDREDI, 4, 6) }), 2);
    assert.equal((await titresEnBase(FAMILLE.id, JEUDI)).length, 3);
    assert.equal((await titresEnBase(AMIS.id, JEUDI)).length, 2);
    assert.ok(!lignes.some((l) => l.includes('"evenement":"erreur"')), lignes.join('\n'));
    for (const v of [...Object.values(J).flatMap((j) => [j.pseudo, j.id]), ...membres.values()]) assert.ok(!lignes.join('').includes(v), v);
  });

  describe('le dimanche 1er novembre', () => {
    before(async () => {
      // « Famille » : Inès, cinq jours de cartes, sans erreur ni passe ; Hugo a passé une carte ; Thomas n'a eu des cartes
      // que quatre jours ; Marie a fait une erreur. « Amis » : Léa et Paul. Le Devin : Thomas, puis Léa.
      await comptes(FAMILLE.id, 'Thomas', { points: 3, jours: 4 });
      await comptes(FAMILLE.id, 'Ines', { points: 2, jours: 5 });
      await comptes(FAMILLE.id, 'Hugo', { points: 2, jours: 6, passes: 1 });
      await comptes(FAMILLE.id, 'Marie', { points: 1, jours: 5, erreurs: 1 });
      await comptes(AMIS.id, 'Lea', { points: 2, jours: 5 });
      await comptes(AMIS.id, 'Paul', { points: 1, jours: 5 });
      await comptes(AMIS.id, 'Marie', { jours: 3 });
      // « Nouveau » : Uma aurait Le Devin et Le Sans-Faute, mais le cercle dort ce dimanche.
      await comptes(NOUVEAU.id, 'Uma', { points: 2, jours: 5 });
      // Une réponse de Hugo qui ne s'ouvre plus (chiffrée sous une autre clé) : les tempéraments de « Famille » échoueront.
      await base.admin.query('UPDATE reponse SET chiffre = $3 WHERE joueur_id = $1 AND texte_id = $2',
        [n('Hugo').id, T(2), chiffrerReponse(randomBytes(32), n('Hugo').id, T(2), SECURITE)]);
    });
    const echecsDesTemperaments = () => s.journal.filter((l) => l.includes('"erreur":"temperaments:')).length;
    const titre = (cercle: { id: string; nom: string }, nom: string) =>
      ({ id: `t-${cercle.id}-devin`, type: 'titre', cercle, titre: 'devin', titulaires: [visage(cercle.id, nom)] });
    // Marie : T12 à T16, cinq sécurités, puis T17, une liberté ; son curseur : treize sécurités et une liberté.
    const phraseDeMarie = { id: 'phrase', type: 'phrase_semaine',
      phrase: typographier('Cette semaine, entre sécurité et liberté, tu as le plus souvent choisi la sécurité.'), curseur: curseurAffiche('S', curseurDepuis(14, 1)) };
    const marie = () => [
      'vote', 'auteurs',
      badge(FAMILLE, 'pas_de_cote', ['Marie']), badge(FAMILLE, 'sans_faute', ['Ines']),
      badge(AMIS, 'pas_de_cote', ['Marie']), badge(AMIS, 'sans_faute', ['Lea', 'Paul']),
      titre(FAMILLE, 'Thomas'), titre(AMIS, 'Lea'), phraseDeMarie,
    ];
    const sansVoteNiAuteurs = (r: Revelation) => r.etapes.filter((e) => e.type !== 'vote' && e.type !== 'auteurs');

    test('avant 18h, rien du dimanche ; à 18h05, l’ordre des étapes ; Le Pas de Côté et la lecture de la phrase s’écrivent, Le Sans-Faute attend 18h11', async () => {
      s.horloge.regler(A_PARIS(DIMANCHE_2, 17, 59, 59));
      const veille = await revelation('Marie');
      assert.deepEqual(veille.etapes.map((e) => e.type), ['vote', 'auteurs']);

      s.horloge.regler(A_PARIS(DIMANCHE_2, 18, 5));
      const r = await revelation('Marie');
      assert.deepEqual(r.etapes.slice(0, 2).map((e) => e.id), marie().slice(0, 2));
      assert.deepEqual(sansVoteNiAuteurs(r), marie().slice(2));
      assert.deepEqual(await titresEnBase(FAMILLE.id, DIMANCHE_2), pasDeCoteEnBase(FAMILLE.id, ['Marie'], T(14)));
      assert.deepEqual(await titresEnBase(AMIS.id, DIMANCHE_2), pasDeCoteEnBase(AMIS.id, ['Marie'], T(14)));
      assert.deepEqual(await lectureGardee('Marie'), [{ jour: DIMANCHE_2, nettes: 1 }], 'gardée dès 18h (second tour, constat 1)');
      assert.equal(echecsDesTemperaments(), 0, 'les tempéraments attendent la prise des titres');
    });

    const ligneAutre = async () => (await base.admin.query('SELECT eveille, titres_calcules FROM journee_cercle WHERE cercle_id = $1 AND jour = $2',
      [AUTRE.id, DIMANCHE_2])).rows;
    const titresDe = (r: Revelation) => r.etapes.filter((e) => e.type === 'titre');
    const fideleYann = fideleYannDe;

    test('une réponse en retard au texte du dimanche, arrivée à 18:09:59, compte pour Le Fidèle ; rien ne se fige avant 18h11', async () => {
      // « Autre » : Yann a répondu à six textes de la semaine (compté ici), pas encore à celui du dimanche (T18). Il ouvre
      // Répondre à 17h58 ; sa réponse, arrivée à 18:09:59 (l'heure d'arrivée juge le retard, règle 6), s'écrit après une
      // lecture de 18:10:59 (revue du lot 2 : le titre ne doit pas être figé sans elle).
      await base.admin.query(
        `INSERT INTO compte_semaine (cercle_id, membre_id, semaine, points, raisons_trouvees, tentatives_subies, erreurs_subies, jours_avec_cartes,
           erreurs_faites, passes_faites, textes_repondus) VALUES ($1, $2, $3, 0, 0, 0, 0, 0, 0, 0, 6)
         ON CONFLICT (membre_id, semaine) DO UPDATE SET textes_repondus = 6`, [AUTRE.id, membre(AUTRE.id, 'Yann'), DIMANCHE_2]);
      s.horloge.regler(A_PARIS(DIMANCHE_2, 17, 58));
      assert.deepEqual((await appel('Yann', 'POST', '/api/repondre/ouvrir', { texte: T(15) })).json.donnees, { note: true });
      s.horloge.regler(A_PARIS(DIMANCHE_2, 18, 10, 59));
      assert.deepEqual(titresDe(await revelation('Zoe')), []);
      assert.deepEqual(await ligneAutre(), [], 'à 18:10:59, rien ne se fige');
      s.horloge.regler(A_PARIS(DIMANCHE_2, 18, 9, 59));
      const r = await appel('Yann', 'POST', '/api/repondre', { texte: T(15), position: 3, raison: 'aucune' });
      assert.equal(r.statut, 200, r.texte);
      assert.notEqual(r.json.donnees.enRetard, null, 'acceptée, en retard');
      s.horloge.regler(A_PARIS(DIMANCHE_2, 18, 10, 59));
      assert.deepEqual(titresDe(await revelation('Zoe')), [fideleYann()], 'calculé avec sa réponse, sans être écrit');
      assert.deepEqual(await ligneAutre(), []);
      assert.deepEqual(await titresEnBase(AUTRE.id, DIMANCHE_2), []);
    });

    test('à 18h11, un départ pendant le figeage des titres : aucune erreur, ni pour le départ, ni pour la révélation (verrou du cercle, lot 1)', async () => {
      // Vic entre dans « Autre » (pour ce test, arrivé avant 18h), y a répondu aux sept textes : il serait Fidèle avec Yann.
      // Il part pendant la première lecture qui fige, comme le fera « Quitter » : le verrou du cercle, la ligne du
      // dimanche (`avantDepart`, eveil.ts), puis son départ. La lecture attend le verrou avant toute ligne, relit les
      // membres, et fige Le Fidèle de Yann seul, avec sa réponse de 18:09:59. La ligne apparaît à 18h11.
      const vic = (await base.admin.query<{ id: string }>(
        'INSERT INTO membre (id, cercle_id, joueur_id, rond, createur, arrive_le) VALUES (gen_random_uuid(), $1, $2, $3, false, $4) RETURNING id',
        [AUTRE.id, n('Vic').id, 'V', A_PARIS(JOUR(9), 9)])).rows[0]?.id as string;
      await base.admin.query(
        `INSERT INTO compte_semaine (cercle_id, membre_id, semaine, points, raisons_trouvees, tentatives_subies, erreurs_subies, jours_avec_cartes,
           erreurs_faites, passes_faites, textes_repondus) VALUES ($1, $2, $3, 0, 0, 0, 0, 0, 0, 0, 7)`, [AUTRE.id, vic, DIMANCHE_2]);
      s.horloge.regler(A_PARIS(DIMANCHE_2, 18, 11));
      const avant = s.journal.length;
      const depart = await base.admin.connect();
      let erreurDuDepart: unknown = null;
      try {
        await depart.query('BEGIN');
        await depart.query("SELECT pg_advisory_xact_lock(hashtextextended('cercle:' || $1::uuid::text, 0))", [AUTRE.id]);
        const lecture = appel('Zoe', 'GET', '/api/revelation');
        const fin = Date.now() + 10_000;
        while (((await base.admin.query("SELECT 1 FROM pg_locks WHERE locktype = 'advisory' AND NOT granted AND objsubid = 1")).rowCount ?? 0) < 1) {
          if (Date.now() > fin) throw new Error('la lecture n’attend pas le verrou du cercle');
          await new Promise((r) => setTimeout(r, 25));
        }
        try {
          await depart.query('INSERT INTO journee_cercle (cercle_id, jour, eveille) VALUES ($1, $2, true) ON CONFLICT (cercle_id, jour) DO NOTHING', [AUTRE.id, DIMANCHE_2]);
          await depart.query('DELETE FROM membre WHERE id = $1', [vic]);
          await depart.query('COMMIT');
        } catch (e) {
          erreurDuDepart = e;
          await depart.query('ROLLBACK');
        }
        const r = await lecture;
        assert.equal(erreurDuDepart, null, `le départ : ${String(erreurDuDepart)}`);
        assert.equal(r.statut, 200, r.texte);
        assert.deepEqual(titresDe(r.json.donnees as Revelation), [fideleYann()]);
      } finally {
        depart.release();
      }
      assert.deepEqual(await ligneAutre(), [{ eveille: true, titres_calcules: true }]);
      assert.deepEqual(await titresEnBase(AUTRE.id, DIMANCHE_2), [{ sorte: 'fidele', membre: membre(AUTRE.id, 'Yann'), texte: null }]);
      assert.deepEqual(s.journal.slice(avant).filter((l) => l.includes('"evenement":"erreur"')), []);
    });

    test('à 18h11, tout se fige une fois, même par trois lectures en même temps ; Le Sans-Faute sans vote, pour qui n’a pas répondu', async () => {
      s.horloge.regler(A_PARIS(DIMANCHE_2, 18, 11));
      // L'ordre des prises (revue du lot 2) : chaque lecture qui va figer prend les verrous des membres de tous ses cercles
      // à figer (Le Mesuré et Le Tranché sont des lignes par personne), avant toute ligne de `journee_cercle`. Le verrou
      // tenu à part est celui d'un membre du seul cercle qui se prend en second (Léa ou Thomas) : la lecture de Marie
      // l'attend sans avoir rien pris du premier cercle. Puis celles de Paul et de Léa partent ; relâché, toutes finissent.
      const second = [FAMILLE, AMIS].sort((x, y) => (x.id < y.id ? -1 : 1))[1];
      const seul = second === AMIS ? 'Lea' : 'Thomas';
      const tenant = await base.admin.connect();
      const lectures = await (async () => {
        await tenant.query('BEGIN');
        await tenant.query('SELECT pg_advisory_xact_lock(1811, $1::int)', [Number.parseInt(n(seul).id.replace(/-/g, '').slice(0, 8), 16) | 0]);
        const deMarie = revelation('Marie');
        const EN_ATTENTE = "SELECT pid FROM pg_locks WHERE locktype = 'advisory' AND NOT granted AND classid = 1811 AND objsubid = 2";
        const fin = Date.now() + 10_000;
        while (((await base.admin.query(EN_ATTENTE)).rowCount ?? 0) < 1) {
          if (Date.now() > fin) throw new Error(`la lecture de Marie n'attend pas le verrou de ${seul}`);
          await new Promise((r) => setTimeout(r, 25));
        }
        const ecritures = await base.admin.query(`SELECT 1 FROM pg_locks l JOIN pg_class r ON r.oid = l.relation
          WHERE r.relname = 'journee_cercle' AND l.mode = 'RowExclusiveLock' AND l.pid IN (${EN_ATTENTE})`);
        assert.equal(ecritures.rowCount, 0, 'la lecture qui attend ne tient aucune ligne de journee_cercle');
        // dans un objet : rendue telle quelle, la promesse attendrait les lectures avant le ROLLBACK qui les libère
        return { promesses: Promise.all([deMarie, revelation('Paul'), revelation('Lea')]) };
      })().finally(async () => { await tenant.query('ROLLBACK'); tenant.release(); });
      const [m, p, l] = await lectures.promesses;
      assert.deepEqual(sansVoteNiAuteurs(m), marie().slice(2));
      // Paul n'a ni réponse ni carte pour T17 : pas de vote, donc pas d'annonce du Pas de Côté de Marie ; Le Sans-Faute et
      // les titres de ses cercles, puis sa phrase (« Nouveau » n'a pas de titre).
      assert.deepEqual(ids(p), [`b-${FAMILLE.id}-sans_faute`, `b-${AMIS.id}-sans_faute`, `t-${FAMILLE.id}-devin`, `t-${AMIS.id}-devin`, 'phrase']);
      assert.deepEqual(ids(l), [`b-${AMIS.id}-sans_faute`, `t-${AMIS.id}-devin`, 'phrase']);
      const sorte = (x: string, ...noms: string[]) => noms.map((y) => ({ sorte: x, membre: y, texte: null as string | null }));
      assert.deepEqual(await titresEnBase(FAMILLE.id, DIMANCHE_2), enOrdre([
        ...pasDeCoteEnBase(FAMILLE.id, ['Marie'], T(14)),
        ...sorte('sans_faute', membre(FAMILLE.id, 'Ines')), ...sorte('devin', membre(FAMILLE.id, 'Thomas')),
      ]));
      assert.deepEqual(await titresEnBase(AMIS.id, DIMANCHE_2), enOrdre([
        ...pasDeCoteEnBase(AMIS.id, ['Marie'], T(14)),
        ...sorte('sans_faute', membre(AMIS.id, 'Lea'), membre(AMIS.id, 'Paul')), ...sorte('devin', membre(AMIS.id, 'Lea')),
      ]));
      assert.deepEqual(await lectureGardee('Marie'), [{ jour: DIMANCHE_2, nettes: 1 }]);
      // La phrase de Marie, relue après que sa lecture a changé de dimanche : la même.
      assert.deepEqual(phrase(await revelation('Marie')), phraseDeMarie);
      // Les tempéraments de « Famille » ont échoué, une fois, à part : ses titres sont figés quand même.
      assert.equal(echecsDesTemperaments(), 1);
      assert.equal((await base.admin.query("SELECT titres_calcules FROM journee_cercle WHERE cercle_id = $1 AND jour = $2", [FAMILLE.id, DIMANCHE_2])).rows[0]?.titres_calcules, true);
      await base.admin.query('UPDATE reponse SET chiffre = $3 WHERE joueur_id = $1 AND texte_id = $2',
        [n('Hugo').id, T(2), chiffrerReponse(CLE_REPONSES_TEST, n('Hugo').id, T(2), SECURITE)]);
    });

    test('la phrase : encore flou, sans curseur ; pas de phrase quand rien ne s’applique ; jamais une révélation pour elle seule', async () => {
      s.horloge.regler(A_PARIS(DIMANCHE_2, 18, 20));
      const x = await revelation('Xavier');
      assert.deepEqual(phrase(x), { id: 'phrase', type: 'phrase_semaine', phrase: typographier('Cette semaine, ton portrait est encore flou. Chaque réponse le précise.'), curseur: null });
      assert.deepEqual(await lectureGardee('Xavier'), [{ jour: DIMANCHE_2, nettes: 0 }]);
      // Zoé : nette depuis le 25 octobre, une seule réponse cette semaine. Elle n'avait pas ouvert sa révélation ce soir-là :
      // rien ne s'est gardé, la phrase qu'elle n'a pas reçue ne lui fait rien perdre (Game design, 23 décembre, partie C) :
      // ce dimanche, sa phrase le lui dit, comparée à son arrivée.
      const z = await revelation('Zoe');
      assert.deepEqual(z.etapes.map((e) => e.type), ['vote', 'auteurs', 'titre', 'phrase_semaine'], 'le vote, les auteurs, Le Fidèle de Yann, la phrase');
      assert.equal(phrase(z)?.phrase, typographier('Entre sécurité et liberté, tu choisis le plus souvent la sécurité.'));
      assert.deepEqual(await lectureGardee('Zoe'), [{ jour: DIMANCHE_2, nettes: 1 }]);
      // « Nouveau » dort ce dimanche : Vic et Wanda n'ont répondu à aucun des sept derniers textes, il ne reste qu'Uma et
      // Paul hors pause (règle 5 ; lot 2, eveil.ts). Ni titre ni Sans-Faute : Uma, sans réponse à T17, n'a rien à révéler.
      assert.equal((await appel('Uma', 'GET', '/api/revelation')).json.erreur, 'rien_a_reveler');
      assert.deepEqual((await base.admin.query('SELECT eveille, titres_calcules FROM journee_cercle WHERE cercle_id = $1 AND jour = $2',
        [NOUVEAU.id, DIMANCHE_2])).rows, [{ eveille: false, titres_calcules: true }]);
      assert.deepEqual(await titresEnBase(NOUVEAU.id, DIMANCHE_2), []);
      // Wanda : ni réponse, ni carte, ni titre : rien à révéler, pas même une phrase.
      const w = await appel('Wanda', 'GET', '/api/revelation');
      assert.equal(w.json.erreur, 'rien_a_reveler');
      assert.deepEqual(await lectureGardee('Wanda'), []);
    });

    test('une phrase pas reçue ne fait rien perdre : Lou, sans révélation le 1er novembre, apprend le 8 sa tension devenue nette ; la même jusqu’au lundi 18h', async () => {
      // Game design, 23 décembre, partie C (l'exemple de Léa). Lou est dans « Dort » avec deux membres qui ne répondent
      // jamais : le cercle dort. Elle répond à l'entrée et aux textes des jours, jamais à celui du samedi : pas de
      // révélation le 25 octobre (cinq sécurités et l'entrée, pas encore nette), ni le 1er novembre (dix, nette : elle l'est
      // devenue cette semaine-là), donc pas de phrase. La semaine d'après, elle ne répond qu'au texte du samedi, sur une
      // autre tension : le 8 novembre, sa phrase lui dit sa tension, comparée à son arrivée. À la lettre d'avant (le
      // dimanche d'avant recalculé, où elle était déjà nette), elle n'aurait jamais été dite.
      const DORT = { id: '00000000-0000-4000-8000-0000000d3a05', nom: 'Dort-Q8' };
      const DIMANCHE_3 = JOUR(22);
      for (const [nom, rond] of [['Lou', 'O'], ['Rose', 'R'], ['Sam', 'S']] as const) J[nom] = await nouveauJoueur(base, `${nom}-Q8`, rond);
      await base.admin.query("INSERT INTO cercle (id, intitule, entree_1, entree_2, entree_3) VALUES ($1, $2, 'T01', 'T02', 'T03')", [DORT.id, DORT.nom]);
      for (const [i, nom] of ['Lou', 'Rose', 'Sam'].entries()) {
        await base.admin.query('INSERT INTO membre (id, cercle_id, joueur_id, rond, createur, arrive_le) VALUES (gen_random_uuid(), $1, $2, $3, $4, $5)',
          [DORT.id, n(nom).id, n(nom).rond, i === 0, new Date(Date.UTC(2026, 9, 5, 12, 0, i))]);
      }
      for (const texte of ['T01', ...[2, 3, 4, 5, 6, 9, 10, 11, 12, 13, 21].map(T)]) {
        await base.admin.query('INSERT INTO reponse (joueur_id, texte_id, moment, chiffre, consentement_id) VALUES ($1, $2, $3, $4, $5)',
          [n('Lou').id, texte, texte === 'T01' ? 'entree' : 'jour', chiffrerReponse(CLE_REPONSES_TEST, n('Lou').id, texte, SECURITE as never), n('Lou').consentement]);
      }
      const gardee = async () => (await base.admin.query<{ jour: string; nettes: number; avant: number | null }>(
        'SELECT jour::text AS jour, nettes, nettes_avant AS avant FROM portrait_dimanche WHERE joueur_id = $1', [n('Lou').id])).rows;
      // Dix arbitrages nets vers la sécurité, et l'entrée, qui y penche (w = 1/2) : W = 21/2.
      const attendue = { id: 'phrase', type: 'phrase_semaine', phrase: typographier('Entre sécurité et liberté, tu choisis le plus souvent la sécurité.'),
        curseur: curseurAffiche('S', curseurDepuis(F(21, 2), 0)) };
      for (const dimanche of [DIMANCHE_1, DIMANCHE_2]) {
        s.horloge.regler(A_PARIS(dimanche, 18, 20));
        assert.equal((await appel('Lou', 'GET', '/api/revelation')).json.erreur, 'rien_a_reveler', dimanche);
      }
      assert.deepEqual(await gardee(), []);
      s.horloge.regler(A_PARIS(DIMANCHE_3, 18, 5));
      const avant = await revelation('Lou');
      assert.deepEqual(avant.etapes.map((e) => e.type), ['vote', 'auteurs', 'phrase_semaine']);
      assert.deepEqual(phrase(avant), attendue);
      // Sa première lecture, à 18h05, garde la ligne, avec celle à laquelle la phrase s'est comparée (l'arrivée : rien de
      // net). Avant : « avant 18h11, rien ne se garde », et qui ne rouvrait pas relisait la même phrase le dimanche
      // suivant (second tour, constat 1).
      assert.deepEqual(await gardee(), [{ jour: DIMANCHE_3, nettes: 1, avant: 0 }]);
      // À 18h11, rien ne change.
      s.horloge.regler(A_PARIS(DIMANCHE_3, 18, 11));
      assert.deepEqual(phrase(await revelation('Lou')), attendue);
      assert.deepEqual(await gardee(), [{ jour: DIMANCHE_3, nettes: 1, avant: 0 }]);
      // Relue ensuite, jusqu'au lundi 18h : la même phrase, comparée à la même lecture.
      for (const [jour, h, m] of [[DIMANCHE_3, 22, 0], [JOUR(23), 17, 59]] as const) {
        s.horloge.regler(A_PARIS(jour, h, m));
        assert.deepEqual(phrase(await revelation('Lou')), attendue, `${jour} ${h}h${m}`);
      }
      assert.deepEqual(await gardee(), [{ jour: DIMANCHE_3, nettes: 1, avant: 0 }]);
      // « Emporter mes données » : les tensions déjà annoncées, et parmi elles celles annoncées avant ce dimanche (Juridique,
      // 24 décembre). Lou : avant son premier dimanche, rien n'était annoncé.
      const fichier = async (nom: string) => {
        const r = await appel(nom, 'GET', '/api/reglages/donnees');
        assert.equal(r.statut, 200, r.texte);
        return JSON.parse((r.json.donnees as { contenu: string }).contenu).phrase_de_la_semaine;
      };
      const securite = typographier('entre la sécurité et la liberté');
      assert.deepEqual(await fichier('Lou'), { dimanche: DIMANCHE_3, tensions_deja_annoncees: [securite], tensions_annoncees_avant_ce_dimanche: [] });
      // Marie : sécurité, annoncée le 25 octobre, avant son dimanche du 1er novembre.
      assert.deepEqual(await fichier('Marie'), { dimanche: DIMANCHE_2, tensions_deja_annoncees: [securite], tensions_annoncees_avant_ce_dimanche: [securite] });
      // Wanda n'a jamais eu de phrase : rien n'est gardé.
      assert.equal(await fichier('Wanda'), null);
    });

    test('vu annoncé : la marque la plus avancée, qui ne recule pas ; rien avant 18h ; au 18h suivant, même ce que sa révélation n’annonçait pas', async () => {
      const rev = creerRevelation({ pools: { jeu: base.module('jeu'), comptes: base.module('comptes'), envoi: base.module('envoi') },
        config: s.config, verificateur: null, journal: creerJournal(() => {}), gardeDesBadges: null, estCoupe: () => false });
      const a = (nom: string, cercle: { id: string }, quoi: Annonce, maintenant: Date, jour = DIMANCHE_2) =>
        commeJoueur(base, n(nom).id, (c) => rev.aVuLAnnonce(c, n(nom).id, cercle.id, jour, quoi, maintenant), undefined, maintenant);
      const QUOI: readonly Annonce[] = ['pas_de_cote', 'sans_faute', 'titres', 'surprise'];
      const vu = async (nom: string, maintenant: Date): Promise<string[]> => {
        const l: string[] = [];
        for (const k of [FAMILLE, AMIS]) for (const q of QUOI) if (await a(nom, k, q, maintenant)) l.push(`${k.nom}:${q}`);
        return l.sort();
      };
      const de = (...l: string[]) => l.sort();
      const ici = A_PARIS(DIMANCHE_2, 18, 25);
      s.horloge.regler(ici);
      const oublierLesMarques = () => base.admin.query('DELETE FROM reprise_revelation WHERE joueur_id = ANY ($1::uuid[]) AND jour = $2',
        [[n('Marie').id, n('Paul').id], DIMANCHE_2]);
      await oublierLesMarques();
      // Un second titre figé dans « Famille », Le Fidèle de Thomas : les titres n'y sont vus qu'à la dernière étape.
      const fideleFamille = (await base.admin.query<{ id: string }>(
        "INSERT INTO titre (id, cercle_id, sorte, jour, membre_id) VALUES (gen_random_uuid(), $1, 'fidele', $2, $3) RETURNING id",
        [FAMILLE.id, DIMANCHE_2, membre(FAMILLE.id, 'Thomas')])).rows[0]?.id;
      try {
        const etape = async (id: string, nom = 'Marie') => assert.deepEqual((await appel(nom, 'POST', '/api/revelation/etape', { etape: id })).json.donnees, { note: true });
        const marque = async () => (await base.admin.query<{ etape: string }>('SELECT etape FROM reprise_revelation WHERE joueur_id = $1 AND jour = $2',
          [n('Marie').id, DIMANCHE_2])).rows[0]?.etape ?? null;
        assert.deepEqual(await vu('Marie', ici), [], 'pas encore ouverte');
        await etape('auteurs');
        assert.deepEqual(await vu('Marie', ici), []);
        await etape(`b-${FAMILLE.id}-pas_de_cote`);
        assert.deepEqual(await vu('Marie', ici), ['Famille-B3:pas_de_cote'], 'son étape affichée : vu');
        await etape(`b-${AMIS.id}-sans_faute`);
        const badgesVus = ['Famille-B3:pas_de_cote', 'Famille-B3:sans_faute', 'Amis-B3:pas_de_cote', 'Amis-B3:sans_faute'];
        assert.deepEqual(await vu('Marie', ici), de(...badgesVus));
        await etape(`t-${FAMILLE.id}-devin`);
        assert.deepEqual(await vu('Marie', ici), de(...badgesVus), 'Le Fidèle de « Famille » vient après Le Devin');
        await etape(`t-${FAMILLE.id}-fidele`);
        assert.deepEqual(await vu('Marie', ici), de(...badgesVus, 'Famille-B3:titres'), 'les titres d’Amis viennent après');
        // « Revoir » repart du début : la marque ne recule pas, rien ne redevient caché.
        await etape('vote');
        assert.equal(await marque(), `t-${FAMILLE.id}-fidele`);
        assert.deepEqual(await vu('Marie', ici), de(...badgesVus, 'Famille-B3:titres'));
        await etape(`t-${AMIS.id}-devin`);
        const annonces = de(...badgesVus, 'Famille-B3:titres', 'Amis-B3:titres');
        assert.deepEqual(await vu('Marie', ici), annonces);
        await etape('fin');
        await etape(`b-${FAMILLE.id}-pas_de_cote`);
        assert.equal(await marque(), 'fin', 'lue jusqu’à la fin, elle le reste');
        assert.equal((await appel('Marie', 'GET', '/api/aujourdhui')).json.donnees.revoirRevelation, 'revoir');
        // Pas de surprise de la semaine dans ces deux cercles : jamais annoncée, elle n'est « vue » qu'au 18h suivant (et
        // n'existe pas : rien ne se montrera).
        assert.deepEqual(await vu('Marie', ici), annonces);
        // Avant le 18h du jour, rien.
        assert.deepEqual(await vu('Marie', A_PARIS(DIMANCHE_2, 17, 59, 59)), []);
        // Paul n'a pas répondu au texte du dimanche : sa révélation n'a pas Le Pas de Côté de Marie. Lue jusqu'à la fin, il
        // n'est pas « vu » : il se montre au 18h suivant, avec tout le reste.
        assert.deepEqual(await vu('Paul', ici), []);
        await etape('fin', 'Paul');
        const dePaul = ['Famille-B3:sans_faute', 'Famille-B3:titres', 'Amis-B3:sans_faute', 'Amis-B3:titres'];
        assert.deepEqual(await vu('Paul', ici), de(...dePaul));
        assert.deepEqual(await vu('Paul', A_PARIS(LUNDI, 17, 59, 59)), de(...dePaul));
        const tout = de(...annonces, 'Famille-B3:surprise', 'Amis-B3:surprise');
        assert.deepEqual(await vu('Paul', A_PARIS(LUNDI, 18)), tout);
        // Les autres soirs, Le Pas de Côté de même : jeudi, Marie ne l'a pas vu ; vendredi à 18h, il se montre.
        assert.equal(await a('Marie', FAMILLE, 'pas_de_cote', A_PARIS(JEUDI, 18, 30), JEUDI), false);
        assert.equal(await a('Marie', FAMILLE, 'pas_de_cote', A_PARIS(VENDREDI, 18), JEUDI), true);
      } finally {
        await oublierLesMarques();
        await base.admin.query('DELETE FROM titre WHERE id = $1', [fideleFamille]);
      }
    });

    test('vu annoncé, en une lecture (`ceQueLeJoueurAVu`) : chaque titre ; la semaine des titres passés, même avec seulement une surprise ou un Sans-Faute', async () => {
      // Revue du lot 3, constat 1. Une seule lecture de sa révélation répond à tout ; elle ne bouge plus ensuite.
      const rev = creerRevelation({ pools: { jeu: base.module('jeu'), comptes: base.module('comptes'), envoi: base.module('envoi') },
        config: s.config, verificateur: null, journal: creerJournal(() => {}), gardeDesBadges: null, estCoupe: () => false });
      const ici = A_PARIS(DIMANCHE_2, 18, 25);
      s.horloge.regler(ici);
      const vuDe = (nom: string) => commeJoueur(base, n(nom).id, (c) => rev.ceQueLeJoueurAVu(c, n(nom).id, ici), undefined, ici);
      const etape = async (id: string) => assert.deepEqual((await appel('Marie', 'POST', '/api/revelation/etape', { etape: id })).json.donnees, { note: true });
      const oublierLaMarque = () => base.admin.query('DELETE FROM reprise_revelation WHERE joueur_id = $1 AND jour = $2', [n('Marie').id, DIMANCHE_2]);
      const TOUS: readonly Annonce[] = ['devin', 'mystere', 'fidele', 'titres', 'surprise', 'sans_faute', 'pas_de_cote'];
      const annonces = (v: Awaited<ReturnType<typeof vuDe>>, k: { id: string }) => TOUS.filter((q) => v.annonce(k.id, DIMANCHE_2, q));
      const SEMAINE = "('devin', 'mystere', 'fidele', 'surprise', 'sans_faute')";
      const gardes = (await base.admin.query<{ id: string; cercle_id: string; sorte: string; membre_id: string | null; texte_id: string | null }>(
        `SELECT id, cercle_id, sorte, membre_id, texte_id FROM titre WHERE jour = $1 AND cercle_id = ANY ($2::uuid[]) AND sorte IN ${SEMAINE}`,
        [DIMANCHE_2, [FAMILLE.id, AMIS.id]])).rows;
      const ajoutes: string[] = [];
      const ajouter = async (cercle: string, sorte: string, membre: string | null, texte: string | null) => {
        ajoutes.push((await base.admin.query<{ id: string }>(
          'INSERT INTO titre (id, cercle_id, sorte, jour, membre_id, texte_id) VALUES (gen_random_uuid(), $1, $2, $3, $4, $5) RETURNING id',
          [cercle, sorte, DIMANCHE_2, membre, texte])).rows[0]!.id);
      };
      await oublierLaMarque();
      try {
        // 1. Chaque titre : Le Devin de « Famille » est vu avant Le Fidèle de Thomas, qui le suit.
        await ajouter(FAMILLE.id, 'fidele', membre(FAMILLE.id, 'Thomas'), null);
        await etape(`t-${FAMILLE.id}-devin`);
        const v = await vuDe('Marie');
        assert.equal(v.jour, DIMANCHE_2);
        assert.deepEqual(annonces(v, FAMILLE), ['devin', 'sans_faute', 'pas_de_cote']);
        assert.equal(v.semaine(FAMILLE.id, DIMANCHE_2), false);
        await etape(`t-${FAMILLE.id}-fidele`);
        assert.deepEqual(annonces(v, FAMILLE), ['devin', 'sans_faute', 'pas_de_cote'], 'lue une fois, elle ne bouge plus');
        const w = await vuDe('Marie');
        assert.deepEqual(annonces(w, FAMILLE), ['devin', 'fidele', 'titres', 'sans_faute', 'pas_de_cote']);
        assert.equal(w.semaine(FAMILLE.id, DIMANCHE_2), true);
        assert.equal(w.semaine(AMIS.id, DIMANCHE_2), false);
        // Les mêmes réponses qu'une question à la fois.
        for (const k of [FAMILLE, AMIS]) for (const q of TOUS) {
          assert.equal(await commeJoueur(base, n('Marie').id, (c) => rev.aVuLAnnonce(c, n('Marie').id, k.id, DIMANCHE_2, q, ici), undefined, ici),
            w.annonce(k.id, DIMANCHE_2, q), `${k.nom} ${q}`);
        }
        // Un jour d'avant : tout ; un jour d'après : rien ; pas de carte ce dimanche : son verdict, au 18h suivant.
        assert.equal(w.annonce(AMIS.id, ajouterJours(DIMANCHE_2, -7), 'surprise'), true);
        assert.equal(w.semaine(AMIS.id, ajouterJours(DIMANCHE_2, -7)), true);
        assert.equal(w.verdict(FAMILLE.id, ajouterJours(DIMANCHE_2, -1), 2), true);
        assert.equal(w.annonce(FAMILLE.id, ajouterJours(DIMANCHE_2, 1), 'pas_de_cote'), false);
        assert.equal(w.verdict(FAMILLE.id, DIMANCHE_2, 1), false);

        // 2. Une semaine sans titre : « Famille » n'a qu'un Sans-Faute ; « Amis », qu'une surprise.
        await base.admin.query(`DELETE FROM titre WHERE jour = $1 AND cercle_id = ANY ($2::uuid[]) AND sorte IN ${SEMAINE}`,
          [DIMANCHE_2, [FAMILLE.id, AMIS.id]]);
        for (const g of gardes) if (g.cercle_id === FAMILLE.id && g.sorte === 'sans_faute') await ajouter(FAMILLE.id, 'sans_faute', g.membre_id, null);
        await ajouter(AMIS.id, 'surprise', null, T(17));
        await oublierLaMarque();
        const etapes = (await revelation('Marie')).etapes.map((e) => e.id);
        assert.deepEqual(etapes.filter((id) => /^[bts]-/.test(id)),
          [`b-${FAMILLE.id}-pas_de_cote`, `b-${FAMILLE.id}-sans_faute`, `b-${AMIS.id}-pas_de_cote`, `s-${AMIS.id}`]);
        await etape(`b-${FAMILLE.id}-pas_de_cote`);
        let x = await vuDe('Marie');
        assert.deepEqual([x.semaine(FAMILLE.id, DIMANCHE_2), x.semaine(AMIS.id, DIMANCHE_2)], [false, false]);
        await etape(`b-${FAMILLE.id}-sans_faute`);
        x = await vuDe('Marie');
        assert.deepEqual([x.semaine(FAMILLE.id, DIMANCHE_2), x.semaine(AMIS.id, DIMANCHE_2)], [true, false], 'la semaine de « Famille » : son Sans-Faute');
        assert.equal(x.annonce(FAMILLE.id, DIMANCHE_2, 'titres'), false, 'aucun titre à annoncer : au 18h suivant');
        await etape(`b-${AMIS.id}-pas_de_cote`);
        assert.equal((await vuDe('Marie')).semaine(AMIS.id, DIMANCHE_2), false);
        await etape(`s-${AMIS.id}`);
        x = await vuDe('Marie');
        assert.deepEqual([x.semaine(AMIS.id, DIMANCHE_2), x.annonce(AMIS.id, DIMANCHE_2, 'surprise')], [true, true], 'la semaine d’« Amis » : sa surprise');
      } finally {
        await oublierLaMarque();
        await base.admin.query('DELETE FROM titre WHERE id = ANY ($1::uuid[])', [ajoutes]);
        await base.admin.query(`DELETE FROM titre WHERE jour = $1 AND cercle_id = ANY ($2::uuid[]) AND sorte IN ${SEMAINE}`, [DIMANCHE_2, [FAMILLE.id, AMIS.id]]);
        for (const g of gardes) {
          await base.admin.query('INSERT INTO titre (id, cercle_id, sorte, jour, membre_id, texte_id) VALUES ($1, $2, $3, $4, $5, $6)',
            [g.id, g.cercle_id, g.sorte, DIMANCHE_2, g.membre_id, g.texte_id]);
        }
      }
    });

    test('vu annoncé, branché (intégration 3) : sous les visages, la surprise de la semaine, les titres passés, l’écran d’un proche et Mes titres ; rien avant l’annonce, chaque chose à son étape, tout au 18h suivant ; les tempéraments, toujours', async () => {
      // D-115 point 22. Marie, le dimanche 1er novembre à 18h25, titres figés. Sa révélation : le vote, les auteurs, puis
      // dans « Famille » son Pas de Côté et Le Sans-Faute d'Inès, dans « Amis » son Pas de Côté et Le Sans-Faute de Léa et
      // Paul, puis Le Devin de « Famille » (Thomas) et celui d'« Amis » (Léa), et ici une surprise de la semaine dans
      // « Amis », T17, figée avec les titres ; la phrase enfin. Ce que Le Cercle, ses titres passés, l'écran d'un proche et
      // Mes titres montrent de ce dimanche suit sa marque, une étape après l'autre.
      const ici = A_PARIS(DIMANCHE_2, 18, 25);
      const SEMAINE_DU_26 = typographier('Semaine du 26 octobre');
      const ANNONCEES: readonly string[] = ['devin', 'mystere', 'fidele', 'sans_faute', 'pas_de_cote'];
      const lire = async (methode: 'GET' | 'POST', chemin: string, corps?: unknown) => {
        const r = await appel('Marie', methode, chemin, corps);
        assert.equal(r.statut, 200, `${chemin} ${r.texte}`);
        return r.json.donnees;
      };
      const pseudo = (v: Visage) => v.pseudo.replace(/-B3$/, '');
      /** Ce que Marie voit de ce dimanche, une ligne par chose montrée ; et, à part, les tempéraments. */
      const ceQueVoitMarie = async (quand: Date) => {
        s.horloge.regler(quand);
        const vu: string[] = [];
        const temperaments: string[] = [];
        for (const k of [FAMILLE, AMIS]) {
          const c = await lire('POST', '/api/cercle/voir', { cercle: k.id });
          for (const m of c.membres as { visage: Visage; distinctions: string[] }[]) {
            for (const d of m.distinctions) (ANNONCEES.includes(d) ? vu : temperaments).push(`${k.nom}, sous ${pseudo(m.visage)} : ${d}`);
            if (m.visage.id === membre(k.id, 'Marie')) continue;
            const p = await lire('POST', '/api/proche', { cercle: k.id, membre: m.visage.id });
            for (const d of p.distinctions as string[]) (ANNONCEES.includes(d) ? vu : temperaments).push(`${k.nom}, l’écran de ${pseudo(m.visage)} : ${d}`);
          }
          if (c.surpriseSemaine !== null) vu.push(`${k.nom}, la surprise : ${c.surpriseSemaine.id}`);
          const t = await lire('POST', '/api/cercle/titres', { cercle: k.id });
          for (const w of t.semaines as { semaine: string; lignes: { distinction: string; titulaires: Visage[] }[] }[]) {
            if (w.semaine !== SEMAINE_DU_26) continue;
            for (const l of w.lignes) vu.push(`${k.nom}, titres passés : ${l.distinction} ${l.titulaires.map(pseudo).join(' ')}`);
          }
        }
        const moi = await lire('GET', '/api/moi/titres');
        for (const w of moi.semaines as { semaine: string; titres: { distinction: string; cercle: string }[] }[]) {
          if (w.semaine === SEMAINE_DU_26) for (const x of w.titres) vu.push(`Mes titres : ${x.distinction} ${x.cercle}`);
        }
        for (const x of moi.temperaments as { temperament: string; cercle: string | null }[]) temperaments.push(`Mes titres : ${x.temperament} ${x.cercle}`);
        return { vu: vu.sort(), temperaments: temperaments.sort() };
      };
      const etape = async (id: string) => {
        s.horloge.regler(ici);
        assert.deepEqual((await appel('Marie', 'POST', '/api/revelation/etape', { etape: id })).json.donnees, { note: true });
      };
      const oublierLaMarque = () => base.admin.query('DELETE FROM reprise_revelation WHERE joueur_id = $1 AND jour = $2', [n('Marie').id, DIMANCHE_2]);
      const F_ = FAMILLE.nom;
      const A_ = AMIS.nom;
      // Une étape après l'autre : ce qu'elle ajoute.
      const pasDeCoteFamille = [`${F_}, sous Marie : pas_de_cote`, `Mes titres : pas_de_cote ${F_}`];
      const sansFauteFamille = [`${F_}, sous Ines : sans_faute`, `${F_}, l’écran de Ines : sans_faute`];
      const badgesAmis = [`${A_}, sous Marie : pas_de_cote`, `Mes titres : pas_de_cote ${A_}`,
        `${A_}, sous Lea : sans_faute`, `${A_}, l’écran de Lea : sans_faute`, `${A_}, sous Paul : sans_faute`, `${A_}, l’écran de Paul : sans_faute`];
      // Le Pas de Côté de jeudi (Thomas, Inès, Paul dans « Famille » ; Léa, Paul dans « Amis ») a quitté les visages à 18h :
      // d'un jour d'avant le jour révélé, il est déjà dans les titres passés, avant toute étape (D-140 point 7). Un badge
      // déjà vu ne quitte jamais Le Cercle.
      const jeudiFamille = `${F_}, titres passés : pas_de_cote Thomas Ines Paul`;
      const jeudiAmis = `${A_}, titres passés : pas_de_cote Lea Paul`;
      // Le Devin de « Famille » ferme ce que la semaine y annonce : les lignes de ce dimanche entrent dans ses titres passés,
      // chacune déjà vue (Le Pas de Côté de Marie s'ajoute à celui de jeudi, dans la même ligne).
      const devinFamille = [`${F_}, sous Thomas : devin`, `${F_}, l’écran de Thomas : devin`,
        `${F_}, titres passés : devin Thomas`, `${F_}, titres passés : sans_faute Ines`, `${F_}, titres passés : pas_de_cote Thomas Marie Ines Paul`];
      const devinAmis = [`${A_}, sous Lea : devin`, `${A_}, l’écran de Lea : devin`];
      // La surprise d'« Amis » ferme sa semaine.
      const surpriseAmis = [`${A_}, la surprise : ${T(17)}`,
        `${A_}, titres passés : devin Lea`, `${A_}, titres passés : sans_faute Lea Paul`, `${A_}, titres passés : pas_de_cote Lea Marie Paul`];
      const de = (...l: (string | string[])[]) => l.flat().sort();
      const surprise = (await base.admin.query<{ id: string }>(
        "INSERT INTO titre (id, cercle_id, sorte, jour, texte_id) VALUES (gen_random_uuid(), $1, 'surprise', $2, $3) RETURNING id",
        [AMIS.id, DIMANCHE_2, T(17)])).rows[0]?.id;
      await oublierLaMarque();
      try {
        s.horloge.regler(ici);
        assert.deepEqual((await revelation('Marie')).etapes.map((e) => e.id).filter((id) => /^[bts]-/.test(id)), [
          `b-${FAMILLE.id}-pas_de_cote`, `b-${FAMILLE.id}-sans_faute`, `b-${AMIS.id}-pas_de_cote`, `b-${AMIS.id}-sans_faute`,
          `t-${FAMILLE.id}-devin`, `t-${AMIS.id}-devin`, `s-${AMIS.id}`]);
        // Dimanche 18h02, avant toute étape : rien de ce dimanche, mais le badge de jeudi, dans les titres passés.
        assert.deepEqual((await ceQueVoitMarie(A_PARIS(DIMANCHE_2, 18, 2))).vu, de(jeudiFamille, jeudiAmis), '18h02 : le badge de jeudi reste');
        const avant = await ceQueVoitMarie(ici);
        assert.deepEqual(avant.vu, de(jeudiFamille, jeudiAmis), 'pas encore ouverte : rien de ce dimanche');
        await etape('auteurs');
        assert.deepEqual((await ceQueVoitMarie(ici)).vu, de(jeudiFamille, jeudiAmis), 'les auteurs : rien encore');
        // Son Pas de Côté de ce dimanche, vu : sous son visage et dans Mes titres ; pas encore dans les titres passés, qui
        // attendent aussi la dernière étape de la semaine (le petit écart de D-140 point 7).
        await etape(`b-${FAMILLE.id}-pas_de_cote`);
        assert.deepEqual((await ceQueVoitMarie(ici)).vu, de(jeudiFamille, jeudiAmis, pasDeCoteFamille));
        await etape(`b-${FAMILLE.id}-sans_faute`);
        assert.deepEqual((await ceQueVoitMarie(ici)).vu, de(jeudiFamille, jeudiAmis, pasDeCoteFamille, sansFauteFamille), 'les lignes du dimanche de « Famille » attendent ses titres');
        await etape(`b-${AMIS.id}-sans_faute`);
        assert.deepEqual((await ceQueVoitMarie(ici)).vu, de(jeudiFamille, jeudiAmis, pasDeCoteFamille, sansFauteFamille, badgesAmis));
        await etape(`t-${FAMILLE.id}-devin`);
        assert.deepEqual((await ceQueVoitMarie(ici)).vu, de(jeudiAmis, pasDeCoteFamille, sansFauteFamille, badgesAmis, devinFamille));
        await etape(`t-${AMIS.id}-devin`);
        assert.deepEqual((await ceQueVoitMarie(ici)).vu, de(jeudiAmis, pasDeCoteFamille, sansFauteFamille, badgesAmis, devinFamille, devinAmis),
          'les lignes du dimanche d’« Amis » attendent sa surprise');
        await etape(`s-${AMIS.id}`);
        const tout = de(pasDeCoteFamille, sansFauteFamille, badgesAmis, devinFamille, devinAmis, surpriseAmis);
        const lue = await ceQueVoitMarie(ici);
        assert.deepEqual(lue.vu, tout);
        // « Revoir » repart du début : rien ne redevient caché.
        await etape('vote');
        assert.deepEqual((await ceQueVoitMarie(ici)).vu, tout);
        // Les tempéraments ne s'annoncent pas : les mêmes, quelle que soit la marque.
        assert.deepEqual(lue.temperaments, avant.temperaments);
        // Sans la marque : rien de ce dimanche jusqu'au 18h suivant, le badge de jeudi toujours ; le lundi à 18h, tout.
        await oublierLaMarque();
        assert.deepEqual((await ceQueVoitMarie(A_PARIS(LUNDI, 17, 59, 59))).vu, de(jeudiFamille, jeudiAmis));
        const lundi = await ceQueVoitMarie(A_PARIS(LUNDI, 18));
        assert.deepEqual(lundi.vu, tout, 'au 18h suivant');
      } finally {
        s.horloge.regler(ici);
        await oublierLaMarque();
        await base.admin.query('DELETE FROM titre WHERE id = $1', [surprise]);
      }
    });

    test('vu annoncé, les titres passés, pour qui n’a pas l’étape d’un badge : Thomas, arrêté au dernier titre de « Famille », n’y lit pas Le Pas de Côté de Marie de ce dimanche ; le lundi à 18h, si (revue de « vu annoncé », constat 1)', async () => {
      // La révélation de Thomas n'a pas l'étape du Pas de Côté de Marie dans « Famille » (D-116 point 4 b). Il va jusqu'au
      // Devin de « Famille », la dernière étape qui annonce la semaine de ce cercle : la semaine est vue, mais la ligne du
      // Pas de Côté de ce dimanche ne l'est pas. Chaque ligne se juge aussi pour elle-même (D-140 point 7).
      const ici = A_PARIS(DIMANCHE_2, 18, 25);
      const SEMAINE_DU_26 = typographier('Semaine du 26 octobre');
      const sansSuffixe = (v: Visage) => v.pseudo.replace(/-B3$/, '');
      /** Ce que Thomas lit de Le Pas de Côté dans « Famille » : dans les titres passés (semaine du 26 octobre), et sous le
       *  visage de Marie. */
      const lu = async (quand: Date) => {
        s.horloge.regler(quand);
        const t = await appel('Thomas', 'POST', '/api/cercle/titres', { cercle: FAMILLE.id });
        assert.equal(t.statut, 200, t.texte);
        const semaine = (t.json.donnees.semaines as { semaine: string; lignes: { distinction: string; titulaires: Visage[] }[] }[])
          .find((w) => w.semaine === SEMAINE_DU_26);
        const c = await appel('Thomas', 'POST', '/api/cercle/voir', { cercle: FAMILLE.id });
        assert.equal(c.statut, 200, c.texte);
        const marie = (c.json.donnees.membres as { visage: Visage; distinctions: string[] }[]).find((m) => m.visage.id === membre(FAMILLE.id, 'Marie'));
        return {
          titresPasses: semaine?.lignes.find((l) => l.distinction === 'pas_de_cote')?.titulaires.map(sansSuffixe) ?? [],
          sousMarie: (marie?.distinctions ?? []).filter((d) => d === 'pas_de_cote'),
        };
      };
      const marque = () => base.admin.query('DELETE FROM reprise_revelation WHERE joueur_id = $1 AND jour = $2', [n('Thomas').id, DIMANCHE_2]);
      await marque();
      try {
        s.horloge.regler(ici);
        const etapes = ids(await revelation('Thomas'));
        assert.ok(!etapes.includes(`b-${FAMILLE.id}-pas_de_cote`), 'sa révélation n’a pas l’étape du Pas de Côté de Marie');
        const dernier = etapes.filter((id) => id.startsWith(`t-${FAMILLE.id}-`)).at(-1);
        assert.equal(dernier, `t-${FAMILLE.id}-devin`);
        // Avant : le Pas de Côté de jeudi seulement, déjà là (un jour d'avant le jour révélé).
        assert.deepEqual(await lu(ici), { titresPasses: ['Thomas', 'Ines', 'Paul'], sousMarie: [] });
        assert.deepEqual((await appel('Thomas', 'POST', '/api/revelation/etape', { etape: dernier })).json.donnees, { note: true });
        assert.deepEqual(await lu(ici), { titresPasses: ['Thomas', 'Ines', 'Paul'], sousMarie: [] }, 'la semaine vue, pas la ligne de Marie');
        assert.deepEqual(await lu(A_PARIS(LUNDI, 17, 59, 59)), { titresPasses: ['Thomas', 'Ines', 'Paul'], sousMarie: [] });
        // Le lundi à 18h, le 18h suivant : Marie y est, et sous son visage aussi, pour la semaine qui commence.
        assert.deepEqual(await lu(A_PARIS(LUNDI, 18)), { titresPasses: ['Thomas', 'Marie', 'Ines', 'Paul'], sousMarie: ['pas_de_cote'] });
      } finally {
        s.horloge.regler(ici);
        await marque();
      }
    });

    test('vu annoncé, lu seulement s’il le faut : sans ligne du jour révélé, la révélation ne se recalcule pas ; avec, une fois pour Le Cercle entier ; les mêmes réponses (revue de « vu annoncé », constat 3)', async () => {
      const rev = creerRevelation({ pools: { jeu: base.module('jeu'), comptes: base.module('comptes'), envoi: base.module('envoi') },
        config: s.config, verificateur: null, journal: creerJournal(() => {}), gardeDesBadges: null, estCoupe: () => false });
      let lectures = 0;
      const comptee = (c: pg.ClientBase, joueur: string, maintenant: Date) => { lectures += 1; return rev.ceQueLeJoueurAVu(c, joueur, maintenant); };
      /** Le Cercle de Marie dans « Famille », comme la route le lit : sous les visages, puis les titres passés, avec le même
       *  `vu`. `toujours` : la marque lue dans tous les cas, comme avant (la référence). */
      const leCercle = (maintenant: Date, toujours: boolean) => commeJoueur(base, n('Marie').id, async (c) => {
        const membres = await membresDuCercle(c, FAMILLE.id, n('Marie').id);
        const vu: VuALaDemande = toujours ? async () => rev.ceQueLeJoueurAVu(c, n('Marie').id, maintenant)
          : vuALaDemande(comptee, c, n('Marie').id, maintenant);
        const sous = await sousLesVisages(c, FAMILLE.id, membres, maintenant, vu);
        return { sous: [...sous.distinctions], surprise: sous.surprise, passes: await titresPassesDuCercle(c, FAMILLE.id, membres, maintenant, vu) };
      }, undefined, maintenant);
      // Vendredi soir : aucune ligne de « Famille » n'est du vendredi ; Le Pas de Côté de jeudi est sous les visages.
      assert.equal((await base.admin.query('SELECT 1 FROM titre WHERE cercle_id = $1 AND jour = $2', [FAMILLE.id, VENDREDI])).rowCount, 0);
      const vendredi = A_PARIS(VENDREDI, 18, 25);
      const sansLire = await leCercle(vendredi, false);
      assert.equal(lectures, 0, 'vendredi : aucune lecture de la révélation');
      assert.deepEqual(sansLire, await leCercle(vendredi, true));
      assert.ok(sansLire.sous.some(([, d]) => d.includes('pas_de_cote')), 'le badge de jeudi, sous les visages');
      // Dimanche soir : les lignes du dimanche se jugent à la marque, lue une fois pour les deux listes.
      const dimanche = A_PARIS(DIMANCHE_2, 18, 25);
      const lu = await leCercle(dimanche, false);
      assert.equal(lectures, 1, 'dimanche : une lecture, pour sous les visages et les titres passés');
      assert.deepEqual(lu, await leCercle(dimanche, true));
    });

    /** Un coin à part, effacé par `fin` : Nina, dans trois cercles (A, B, C, dans l'ordre de son arrivée), chacun avec Le
     *  Fidèle d'Oscar, figé ; elle a répondu au texte du dimanche. Second tour de la revue, constats 4 et 5. */
    async function leCoinDeNina(o: { readonly figes?: boolean } = {}) {
      const A3 = { id: '00000000-0000-4000-8000-0000000a3c01', nom: 'A-T3' };
      const B3 = { id: '00000000-0000-4000-8000-0000000b3c02', nom: 'B-T3' };
      const C3 = { id: '00000000-0000-4000-8000-0000000c3c03', nom: 'C-T3' };
      for (const [nom, rond] of [['Nina', 'N'], ['Oscar', 'O'], ['Pia', 'P']] as const) J[nom] ??= await nouveauJoueur(base, `${nom}-T3`, rond);
      const places = new Map<string, string>();
      const entrer = async (cercle: { id: string }, nom: string, arrivee: Date) => {
        const r = await base.admin.query<{ id: string }>(
          'INSERT INTO membre (id, cercle_id, joueur_id, rond, createur, arrive_le) VALUES (gen_random_uuid(), $1, $2, $3, false, $4) RETURNING id',
          [cercle.id, n(nom).id, n(nom).rond, arrivee]);
        places.set(`${cercle.id}:${nom}`, (r.rows[0] as { id: string }).id);
      };
      const rev = creerRevelation({ pools: { jeu: base.module('jeu'), comptes: base.module('comptes'), envoi: base.module('envoi') },
        config: s.config, verificateur: null, journal: creerJournal(() => {}), gardeDesBadges: null, estCoupe: () => false });
      const fin = async () => {
        await base.admin.query('DELETE FROM reprise_revelation WHERE joueur_id = $1', [n('Nina').id]);
        await base.admin.query('DELETE FROM portrait_dimanche WHERE joueur_id = $1', [n('Nina').id]);
        await base.admin.query('DELETE FROM reponse WHERE joueur_id = $1', [n('Nina').id]);
        await base.admin.query('DELETE FROM cercle WHERE id = ANY ($1::uuid[])', [[A3.id, B3.id, C3.id]]);
      };
      await fin();
      for (const [i, k] of [A3, B3, C3].entries()) {
        await base.admin.query("INSERT INTO cercle (id, intitule, entree_1, entree_2, entree_3) VALUES ($1, $2, 'T01', 'T02', 'T03')", [k.id, k.nom]);
        await entrer(k, 'Nina', new Date(Date.UTC(2026, 9, 5, 14, i)));
        await entrer(k, 'Oscar', new Date(Date.UTC(2026, 9, 5, 15, i)));
        await entrer(k, 'Pia', new Date(Date.UTC(2026, 9, 5, 16, i)));
        if (o.figes === false) continue;
        await base.admin.query('INSERT INTO journee_cercle (cercle_id, jour, eveille, titres_calcules) VALUES ($1, $2, true, true)', [k.id, DIMANCHE_2]);
        await base.admin.query("INSERT INTO titre (id, cercle_id, sorte, jour, membre_id) VALUES (gen_random_uuid(), $1, 'fidele', $2, $3)",
          [k.id, DIMANCHE_2, places.get(`${k.id}:Oscar`)]);
      }
      await base.admin.query('INSERT INTO reponse (joueur_id, texte_id, moment, chiffre, consentement_id) VALUES ($1, $2, $3, $4, $5)',
        [n('Nina').id, T(14), 'jour', chiffrerReponse(CLE_REPONSES_TEST, n('Nina').id, T(14), SECURITE as never), n('Nina').consentement]);
      return {
        A3, B3, C3, entrer, fin,
        place: (k: { id: string }, nom: string) => places.get(`${k.id}:${nom}`) as string,
        fidele: (k: { id: string }) => `t-${k.id}-fidele`,
        titresVus: async (maintenant: Date) => {
          const vu = await commeJoueur(base, n('Nina').id, (c) => rev.ceQueLeJoueurAVu(c, n('Nina').id, maintenant), undefined, maintenant);
          return [A3, B3, C3].filter((k) => vu.annonce(k.id, DIMANCHE_2, 'titres')).map((k) => k.nom);
        },
        etape: async (id: string) =>
          assert.deepEqual((await appel('Nina', 'POST', '/api/revelation/etape', { etape: id, jour: DIMANCHE_2 })).json.donnees, { note: true }),
        titresMontres: async () => (await revelation('Nina')).etapes.map((e) => e.id).filter((id) => id.startsWith('t-')),
        reprise: async () => (await revelation('Nina')).reprise,
        partir: (cercle: { id: string }, instant: Date) => commeJoueur(base, n('Nina').id, (c) =>
          c.query('DELETE FROM membre WHERE id = $1', [places.get(`${cercle.id}:Nina`)]), undefined, instant),
      };
    }

    test('un cercle quitté : arrêtée sur un titre de B, Nina quitte B ; ni A ni C ne sont vus, la reprise repart au premier titre, C n’est vu qu’une fois montré (second tour, constats 4 et 5)', async () => {
      const x = await leCoinDeNina();
      try {
        const ici = A_PARIS(DIMANCHE_2, 18, 25);
        s.horloge.regler(ici);
        assert.deepEqual(await x.titresMontres(), [x.A3, x.B3, x.C3].map(x.fidele));
        await x.etape(x.fidele(x.B3));
        assert.deepEqual(await x.titresVus(ici), ['A-T3', 'B-T3']);
        await x.partir(x.B3, A_PARIS(DIMANCHE_2, 18, 26));
        const t1 = A_PARIS(DIMANCHE_2, 18, 27);
        s.horloge.regler(t1);
        assert.deepEqual(await x.titresMontres(), [x.A3, x.C3].map(x.fidele));
        // Sa marque n'a plus de rang : avant tous les cercles (constat 4).
        assert.deepEqual(await x.titresVus(t1), []);
        // La reprise repart au premier titre du premier cercle ; avant, après tous les titres, elle sautait C (constat 5).
        assert.equal(await x.reprise(), x.fidele(x.A3));
        await x.etape(x.fidele(x.A3));
        assert.deepEqual(await x.titresVus(t1), ['A-T3'], 'C pas encore montré');
        await x.etape(x.fidele(x.C3));
        assert.deepEqual(await x.titresVus(t1), ['A-T3', 'C-T3']);
      } finally {
        await x.fin();
      }
    });

    test('un cercle quitté puis retrouvé le même soir : A passe au dernier rang ; C n’est ni vu ni sauté (second tour, constat 5)', async () => {
      const x = await leCoinDeNina();
      try {
        const ici = A_PARIS(DIMANCHE_2, 18, 25);
        s.horloge.regler(ici);
        await x.etape(x.fidele(x.A3));
        assert.deepEqual(await x.titresVus(ici), ['A-T3']);
        await x.partir(x.A3, A_PARIS(DIMANCHE_2, 18, 30));
        await x.entrer(x.A3, 'Nina', A_PARIS(DIMANCHE_2, 18, 31));
        const t2 = A_PARIS(DIMANCHE_2, 18, 32);
        s.horloge.regler(t2);
        // Arrivée après 18h dans A : rien de A ne se montre. B et C restent, dans cet ordre ; A est au dernier rang.
        assert.deepEqual(await x.titresMontres(), [x.B3, x.C3].map(x.fidele));
        // Sa marque, restée sur A, ne fait voir ni B ni C ; la reprise repart au premier titre, B.
        assert.deepEqual(await x.titresVus(t2), []);
        assert.equal(await x.reprise(), x.fidele(x.B3));
        await x.etape(x.fidele(x.B3));
        assert.deepEqual(await x.titresVus(t2), ['B-T3'], 'C pas encore montré');
        await x.etape(x.fidele(x.C3));
        assert.deepEqual(await x.titresVus(t2), ['B-T3', 'C-T3']);
      } finally {
        await x.fin();
      }
    });

    test('figé, le dimanche ne change plus : les comptes changent lundi, la révélation reste ; les lectures ne changent rien', async () => {
      s.horloge.regler(A_PARIS(DIMANCHE_2, 18, 30));
      const demandes = [];
      for (const nom of ['Marie', 'Paul', 'Lea', 'Xavier', 'Zoe', 'Wanda', 'Uma']) {
        await appel(nom, 'GET', '/api/etat');
        const jeton = jetons.get(nom) as string;
        demandes.push(['GET', '/api/revelation', { jeton }] as const, ['GET', '/api/etat', { jeton }] as const, ['GET', '/api/aujourdhui', { jeton }] as const);
      }
      const statuts = await lecturesSansEffet(s, base, demandes);
      assert.ok(statuts.every((x) => x < 500), statuts.join(' '));
      assert.equal(echecsDesTemperaments(), 1, 'la prise ne se refait pas');

      s.horloge.regler(A_PARIS(LUNDI, 10));
      await comptes(FAMILLE.id, 'Hugo', { points: 2, jours: 6 });
      await comptes(FAMILLE.id, 'Thomas', { points: 3, jours: 5 });
      await comptes(FAMILLE.id, 'Ines', { points: 2, jours: 5, passes: 1 });
      const r = await revelation('Marie');
      assert.deepEqual(sansVoteNiAuteurs(r), marie().slice(2));
      assert.deepEqual(await lectureGardee('Marie'), [{ jour: DIMANCHE_2, nettes: 1 }]);
      const tout = s.journal.join('');
      for (const v of [...Object.values(J).flatMap((j) => [j.pseudo, j.id]), ...membres.values()]) assert.ok(!tout.includes(v), v);
    });

    test('les tempéraments : un interblocage ou une place effacée remonte, et la lecture se rejoue entière ; au rejeu, ou pour une autre erreur, avalée, au journal (second tour, constat 6 ; troisième tour, F)', async () => {
      // Oscar tient L'Original dans A sans plus le mériter : le figeage le retire. Un déclencheur d'essai fait échouer ce
      // retrait autant de fois que voulu, avec le code voulu (le compte est une séquence, que l'annulation n'annule pas).
      await base.admin.query(`CREATE SEQUENCE essai_temp_compte;
        CREATE TABLE essai_temp (code text NOT NULL, fois int NOT NULL, cible uuid NOT NULL);
        CREATE FUNCTION essai_temp() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path FROM CURRENT AS $f$
          DECLARE e record;
          BEGIN
            SELECT code, fois, cible INTO e FROM essai_temp LIMIT 1;
            IF OLD.id = e.cible AND nextval('essai_temp_compte') <= e.fois THEN RAISE EXCEPTION 'essai' USING ERRCODE = e.code; END IF;
            RETURN OLD;
          END $f$;
        CREATE TRIGGER essai_temp BEFORE DELETE ON temperament FOR EACH ROW EXECUTE FUNCTION essai_temp();`);
      const lignes = (motif: string) => s.journal.filter((l) => l.includes(motif)).length;
      // Ce qui ne doit jamais aller au journal : les identifiants des joueurs, leurs pseudos, le cercle, la place, le tempérament.
      const secrets = new Set<string>();
      const essai = async (code: string, fois: number) => {
        const x = await leCoinDeNina({ figes: false });
        try {
          const cible = (await base.admin.query<{ id: string }>(
            "INSERT INTO temperament (id, sorte, cercle_id, membre_id, depuis) VALUES (gen_random_uuid(), 'original', $1, $2, $3) RETURNING id",
            [x.A3.id, x.place(x.A3, 'Oscar'), DIMANCHE_1])).rows[0]?.id;
          for (const v of [n('Nina').id, n('Nina').pseudo, n('Oscar').id, n('Oscar').pseudo, x.A3.id, x.place(x.A3, 'Oscar'), cible]) {
            if (v !== undefined) secrets.add(v);
          }
          await base.admin.query('TRUNCATE essai_temp');
          await base.admin.query('INSERT INTO essai_temp (code, fois, cible) VALUES ($1, $2, $3)', [code, fois, cible]);
          await base.admin.query("SELECT setval('essai_temp_compte', 1, false)");
          // La ligne se compte à son code (quatrième tour, K).
          const avant = { rejeux: lignes('"erreur":"rejouee:'), temperaments: lignes(`"erreur":"temperaments:${code}"`) };
          s.horloge.regler(A_PARIS(LUNDI, 10, 30)); // la révélation du dimanche, encore
          const r = await appel('Nina', 'GET', '/api/revelation');
          return {
            statut: r.statut,
            rejeux: lignes('"erreur":"rejouee:') - avant.rejeux,
            temperaments: lignes(`"erreur":"temperaments:${code}"`) - avant.temperaments,
            gardeLOriginal: (await base.admin.query('SELECT 1 FROM temperament WHERE id = $1', [cible])).rowCount === 1,
            titresFiges: (await base.admin.query('SELECT titres_calcules AS f FROM journee_cercle WHERE cercle_id = $1 AND jour = $2',
              [x.A3.id, DIMANCHE_2])).rows[0]?.f === true,
          };
        } finally {
          await x.fin();
        }
      };
      try {
        // Rejouée : la seconde fois, le retrait passe ; les tempéraments sont figés, rien au journal des tempéraments.
        for (const code of ['40P01', '23503']) {
          assert.deepEqual(await essai(code, 1), { statut: 200, rejeux: 1, temperaments: 0, gardeLOriginal: false, titresFiges: true }, code);
        }
        // Deux fois : rejouée une fois seulement ; au rejeu, l'erreur est avalée comme avant ce tour : la révélation est
        // servie, les tempéraments d'avant restent, les titres se figent, le code au journal (troisième tour, F).
        for (const code of ['40P01', '23503']) {
          assert.deepEqual(await essai(code, 2), { statut: 200, rejeux: 1, temperaments: 1, gardeLOriginal: true, titresFiges: true }, `${code}, deux fois`);
        }
        // Une autre erreur : comme avant, avalée ; les tempéraments d'avant restent, les titres se figent, une ligne au
        // journal (revue du lot 1, constat 4).
        assert.deepEqual(await essai('22012', 1), { statut: 200, rejeux: 0, temperaments: 1, gardeLOriginal: true, titresFiges: true });
        // Le code, sans identifiant, ni pseudo, ni cercle (quatrième tour, K).
        const journalDesTemperaments = s.journal.filter((l) => l.includes('"erreur":"temperaments:')).join('');
        for (const v of secrets) assert.ok(!journalDesTemperaments.includes(v), v);
      } finally {
        await base.admin.query('DROP TRIGGER essai_temp ON temperament; DROP FUNCTION essai_temp(); DROP TABLE essai_temp; DROP SEQUENCE essai_temp_compte;');
      }
    });

    test('un départ : Le Pas de Côté du partant est effacé ; Le Sans-Faute reste sous « un ancien membre », sans étape', async () => {
      await commeJoueur(base, n('Ines').id, (c) => c.query('DELETE FROM membre WHERE id = $1', [membre(FAMILLE.id, 'Ines')]), undefined, A_PARIS(LUNDI, 11));
      assert.deepEqual(await titresEnBase(FAMILLE.id, JEUDI), pasDeCoteEnBase(FAMILLE.id, ['Thomas', 'Paul'], T(11)));
      assert.deepEqual((await titresEnBase(FAMILLE.id, DIMANCHE_2)).filter((x) => x.sorte === 'sans_faute'), [{ sorte: 'sans_faute', membre: null, texte: null }]);
      s.horloge.regler(A_PARIS(LUNDI, 12));
      const r = await revelation('Marie');
      assert.deepEqual(badges(r).map((b) => b.id), [`b-${FAMILLE.id}-pas_de_cote`, `b-${AMIS.id}-pas_de_cote`, `b-${AMIS.id}-sans_faute`]);
      assert.ok(!JSON.stringify(r).includes('Ines-B3'));
      // La reprise sur l'étape disparue va à la suivante (E3).
      await appel('Marie', 'POST', '/api/revelation/etape', { etape: `b-${FAMILLE.id}-sans_faute` });
      assert.equal((await revelation('Marie')).reprise, `b-${AMIS.id}-pas_de_cote`);
    });

    test('un dimanche plus ancien, jamais figé : il se fige sans erreur, et ses tempéraments ne sont pas refigés', async () => {
      // « Autre » : son dimanche du 25 octobre n'a jamais été figé (sa ligne et ses titres retirés ici).
      const oublier = async () => {
        await base.admin.query('DELETE FROM titre WHERE cercle_id = $1 AND jour = $2', [AUTRE.id, DIMANCHE_1]);
        await base.admin.query('DELETE FROM journee_cercle WHERE cercle_id = $1 AND jour = $2', [AUTRE.id, DIMANCHE_1]);
      };
      const ligneDu = async (jour: string) => (await base.admin.query(
        'SELECT eveille, titres_calcules FROM journee_cercle WHERE cercle_id = $1 AND jour = $2', [AUTRE.id, jour])).rows[0];
      // 1. Le planificateur, le dimanche suivant à 18h05, avant la prise du 1er novembre (sa ligne retirée le temps du
      //    test) : il fige encore le 25 octobre, qui est alors son dernier dimanche figeable. Les tempéraments du 25 ne
      //    se figent pas : celui du 1er novembre est révélé (temperaments.ts lèverait).
      await oublier();
      const second = await ligneDu(DIMANCHE_2);
      await base.admin.query('DELETE FROM journee_cercle WHERE cercle_id = $1 AND jour = $2', [AUTRE.id, DIMANCHE_2]);
      const lignes: string[] = [];
      const pools = { jeu: base.module('jeu'), menage: base.module('menage') };
      await figerLesTitresEnAttente({ garde: null, pools, hasard: tirageDuServeur(s.config.secretSession), journal: creerJournal((x) => lignes.push(x)),
        maintenant: A_PARIS(DIMANCHE_2, 18, 5), cle: CLE_REPONSES_TEST });
      assert.equal((await ligneDu(DIMANCHE_1))?.titres_calcules, true);
      assert.ok(!lignes.some((l) => l.includes('"evenement":"erreur"')), lignes.join('\n'));
      await base.admin.query('INSERT INTO journee_cercle (cercle_id, jour, eveille, titres_calcules) VALUES ($1, $2, $3, $4)',
        [AUTRE.id, DIMANCHE_2, second?.eveille, second?.titres_calcules]);
      // 2. La révélation du 25 octobre relue après la prise du 1er novembre (une horloge d'essai revenue en arrière).
      //    Une réponse de Yann du 22 octobre, qui ne s'ouvre pas, ferait échouer ses tempéraments s'ils se refigeaient.
      await oublier();
      await base.admin.query('INSERT INTO reponse (joueur_id, texte_id, moment, chiffre, consentement_id) VALUES ($1, $2, $3, $4, $5)',
        [n('Yann').id, T(5), 'jour', chiffrerReponse(randomBytes(32), n('Yann').id, T(5), SECURITE), n('Yann').consentement]);
      const avant = echecsDesTemperaments();
      s.horloge.regler(A_PARIS(DIMANCHE_1, 18, 30));
      const r = await appel('Zoe', 'GET', '/api/revelation');
      assert.equal(r.statut, 200, r.texte);
      assert.deepEqual((r.json.donnees as Revelation).etapes.map((e) => e.type), ['vote', 'auteurs', 'phrase_semaine']);
      assert.equal((await base.admin.query('SELECT titres_calcules FROM journee_cercle WHERE cercle_id = $1 AND jour = $2', [AUTRE.id, DIMANCHE_1])).rows[0]?.titres_calcules, true);
      assert.equal(echecsDesTemperaments(), avant, 'les tempéraments du 25 octobre ne sont pas refigés après ceux du 1er novembre');
      await base.admin.query('DELETE FROM reponse WHERE joueur_id = $1 AND texte_id = $2', [n('Yann').id, T(5)]);
      // La prise du 25 octobre écrit aussi la lecture de la phrase de Zoé : elle ne remplace pas celle du 1er novembre.
      assert.deepEqual(await lectureGardee('Zoe'), [{ jour: DIMANCHE_2, nettes: 1 }]);
    });
  });

  describe('la lecture gardée de la phrase, dès la première lecture qui montre la révélation (second tour, constats 1 et 2 ; Game design, 23 décembre)', () => {
    // Chacun dans son cercle, avec deux membres qui ne répondent jamais (le cercle dort, comme celui de Lou) : sa
    // révélation existe parce qu'il a répondu au texte révélé. Les textes T04 à T17 portent sur sécurité / liberté ; huit
    // sécurités font un curseur net (W ≥ 8), sept ne suffisent pas. Le 1er novembre, ses six réponses de la semaine (T12
    // à T17) donnent « Cette semaine, … » si la lecture gardée tient déjà la tension pour nette ; sinon, la même phrase
    // qu'au 25 octobre : la redite.
    const NETTE = typographier('Entre sécurité et liberté, tu choisis le plus souvent la sécurité.');
    const SEMAINE = typographier('Cette semaine, entre sécurité et liberté, tu as le plus souvent choisi la sécurité.');
    const ecrites = (motif: string) => s.journal.filter((l) => l.includes(motif)).length;
    const lecteur = async (nom: string, i: number, k: readonly number[]) => {
      for (const [m, rond] of [['Muet1', 'M'], ['Muet2', 'N']] as const) J[m] ??= await nouveauJoueur(base, `${m}-T3`, rond);
      J[nom] = await nouveauJoueur(base, `${nom}-T3`, 'L');
      const cercle = { id: `00000000-0000-4000-8000-0000000e3d0${i}`, nom: `Lecture-${i}` };
      await base.admin.query("INSERT INTO cercle (id, intitule, entree_1, entree_2, entree_3) VALUES ($1, $2, 'T01', 'T02', 'T03')", [cercle.id, cercle.nom]);
      for (const [j, m] of [nom, 'Muet1', 'Muet2'].entries()) {
        await base.admin.query('INSERT INTO membre (id, cercle_id, joueur_id, rond, createur, arrive_le) VALUES (gen_random_uuid(), $1, $2, $3, $4, $5)',
          [cercle.id, n(m).id, n(m).rond, j === 0, new Date(Date.UTC(2026, 9, 5, 13, i, j))]);
      }
      const repondre = async (l: readonly number[]) => {
        for (const x of l) {
          await base.admin.query("INSERT INTO reponse (joueur_id, texte_id, moment, chiffre, consentement_id) VALUES ($1, $2, 'jour', $3, $4)",
            [n(nom).id, T(x), chiffrerReponse(CLE_REPONSES_TEST, n(nom).id, T(x), SECURITE as never), n(nom).consentement]);
        }
      };
      await repondre(k);
      return {
        cercle,
        repondre,
        phrase: async () => phrase(await revelation(nom)),
        texte: async () => phrase(await revelation(nom))?.phrase ?? null,
        gardee: async () => (await base.admin.query<{ jour: string; nettes: number; avant: number | null }>(
          'SELECT jour::text AS jour, nettes, nettes_avant AS avant FROM portrait_dimanche WHERE joueur_id = $1', [n(nom).id])).rows,
        // Une réponse en retard au texte du dimanche (règle 6) : Répondre ouvert à 17h58, la réponse arrivée à 18h08.
        enRetard: async () => {
          s.horloge.regler(A_PARIS(DIMANCHE_1, 17, 58));
          assert.deepEqual((await appel(nom, 'POST', '/api/repondre/ouvrir', { texte: T(8) })).json.donnees, { note: true });
          return async () => {
            s.horloge.regler(A_PARIS(DIMANCHE_1, 18, 8));
            const r = await appel(nom, 'POST', '/api/repondre', { texte: T(8), position: SECURITE.position, raison: SECURITE.raison });
            assert.equal(r.statut, 200, r.texte);
            assert.notEqual(r.json.donnees.enRetard, null, 'acceptée, en retard');
          };
        },
        fin: () => base.admin.query('DELETE FROM cercle WHERE id = $1', [cercle.id]),
      };
    };
    const SEMAINE_DU_1ER = rangs(9, 14);

    test('Nora lit à 18h05 et ne rouvre jamais : le dimanche suivant, une phrase neuve, jamais la même', async () => {
      const x = await lecteur('Nora', 1, rangs(1, 8));
      try {
        s.horloge.regler(A_PARIS(DIMANCHE_1, 18, 5));
        assert.equal(await x.texte(), NETTE);
        await x.repondre(SEMAINE_DU_1ER);
        s.horloge.regler(A_PARIS(DIMANCHE_2, 18, 5));
        // Avant : rien ne se gardait avant 18h11, et elle relisait NETTE (la redite de Lou, reproduite par la revue).
        assert.equal(await x.texte(), SEMAINE);
        assert.deepEqual(await x.gardee(), [{ jour: DIMANCHE_2, nettes: 1, avant: 1 }]);
      } finally {
        await x.fin();
      }
    });

    test('Malik lit à 18h05, répond au texte du lundi à 20h, rouvre à 21h : la même phrase, mot pour mot ; le dimanche suivant, pas de redite', async () => {
      const x = await lecteur('Malik', 2, rangs(1, 8));
      try {
        s.horloge.regler(A_PARIS(DIMANCHE_1, 18, 5));
        const premiere = await x.phrase();
        assert.equal(premiere?.phrase, NETTE);
        s.horloge.regler(A_PARIS(DIMANCHE_1, 20));
        const r = await appel('Malik', 'POST', '/api/repondre', { texte: T(9), position: SECURITE.position, raison: SECURITE.raison });
        assert.equal(r.statut, 200, r.texte);
        s.horloge.regler(A_PARIS(DIMANCHE_1, 21));
        // Sa réponse de 20h ne compte que pour le dimanche suivant ; la phrase se compare toujours à la même lecture d'avant.
        assert.deepEqual(await x.phrase(), premiere);
        assert.deepEqual(await x.gardee(), [{ jour: DIMANCHE_1, nettes: 1, avant: 0 }]);
        await x.repondre(rangs(10, 14));
        s.horloge.regler(A_PARIS(DIMANCHE_2, 18, 5));
        assert.equal(await x.texte(), SEMAINE);
      } finally {
        await x.fin();
      }
    });

    // D-138 : la phrase du dimanche se calcule sur Moi limité aux textes jusqu'à celui du dimanche. Une réponse au texte
    // du lundi n'y entre pas, ni à une relecture jusqu'au lundi 18h, ni à la première lecture (le texte du lundi ouvre à
    // 18h00 : on peut y répondre avant d'ouvrir sa révélation). Moi la prend tout de suite ; le dimanche suivant la compte.
    test('Malik lit à 18h05, répond au texte du lundi le lundi à 9h, relit à 12h : la même phrase, mot pour mot, avec le même curseur (D-138)', async () => {
      const x = await lecteur('Malik-l', 8, rangs(1, 8));
      try {
        s.horloge.regler(A_PARIS(DIMANCHE_1, 18, 5));
        const premiere = await x.phrase();
        assert.deepEqual(premiere, { id: 'phrase', type: 'phrase_semaine', phrase: NETTE, curseur: curseurAffiche('S', curseurDepuis(8, 0)) });
        // Lundi 9h : le texte du lundi (ouvert dimanche à 18h), une liberté ; elle déplacerait le curseur.
        s.horloge.regler(A_PARIS(JOUR(9), 9));
        const r = await appel('Malik-l', 'POST', '/api/repondre', { texte: T(9), position: LIBERTE.position, raison: LIBERTE.raison });
        assert.equal(r.statut, 200, r.texte);
        s.horloge.regler(A_PARIS(JOUR(9), 12));
        assert.deepEqual(await x.phrase(), premiere);
        assert.deepEqual(await x.gardee(), [{ jour: DIMANCHE_1, nettes: 1, avant: 0 }]);
      } finally {
        await x.fin();
      }
    });

    test('Iris répond au texte du lundi le dimanche à 18h02, puis ouvre sa révélation pour la première fois à 18h05 : sa phrase ne compte pas cette réponse (D-138)', async () => {
      const x = await lecteur('Iris', 9, rangs(1, 7));
      try {
        // Sept sécurités jusqu'au texte du dimanche : pas encore nette. La huitième, au texte du lundi, la rendrait nette.
        s.horloge.regler(A_PARIS(DIMANCHE_1, 18, 2));
        const r = await appel('Iris', 'POST', '/api/repondre', { texte: T(9), position: SECURITE.position, raison: SECURITE.raison });
        assert.equal(r.statut, 200, r.texte);
        s.horloge.regler(A_PARIS(DIMANCHE_1, 18, 5));
        assert.deepEqual(await x.phrase(), { id: 'phrase', type: 'phrase_semaine', phrase: SEMAINE, curseur: curseurAffiche('S', curseurDepuis(7, 0)) });
        assert.deepEqual(await x.gardee(), [{ jour: DIMANCHE_1, nettes: 0, avant: 0 }]);
      } finally {
        await x.fin();
      }
    });

    test('Hugo répond en retard à 18h08 et ouvre à 18h09 : sa première lecture compte sa réponse ; le dimanche suivant, pas de redite', async () => {
      const x = await lecteur('Hugo-a', 3, rangs(1, 7));
      try {
        const repondre = await x.enRetard();
        await repondre();
        s.horloge.regler(A_PARIS(DIMANCHE_1, 18, 9));
        assert.equal(await x.texte(), NETTE);
        await x.repondre(SEMAINE_DU_1ER);
        s.horloge.regler(A_PARIS(DIMANCHE_2, 18, 5));
        // Avant : rien ne se gardait à 18h09, et cette phrase revenait.
        assert.equal(await x.texte(), SEMAINE);
      } finally {
        await x.fin();
      }
    });

    test('Hugo, le cas rare : un résumé de la semaine à 18h05, sa réponse en retard à 18h08 ; aucune tension n’est annoncée ce dimanche-là ; rouverte ou non, le dimanche suivant lui dit la tension devenue nette (Game design, 24 décembre, option 1)', async () => {
      const sans = await lecteur('Hugo-b', 4, rangs(1, 7));
      const avec = await lecteur('Hugo-c', 5, rangs(1, 7));
      try {
        for (const x of [sans, avec]) {
          const repondre = await x.enRetard();
          s.horloge.regler(A_PARIS(DIMANCHE_1, 18, 5));
          // Sept sécurités : pas encore nette ; six dans la semaine.
          assert.equal(await x.texte(), SEMAINE);
          assert.deepEqual(await x.gardee(), [{ jour: DIMANCHE_1, nettes: 0, avant: 0 }]);
          await repondre();
        }
        // Celui qui rouvre à 21h : sa réponse en retard a rendu la sécurité nette, mais seule la première lecture du
        // dimanche annonce une tension. La phrase reste le résumé de la semaine, et la ligne ne change pas. (Avant, la
        // relecture annonçait la tension : il pouvait ne jamais la voir.)
        s.horloge.regler(A_PARIS(DIMANCHE_1, 21));
        assert.equal(await avec.texte(), SEMAINE);
        assert.deepEqual(await avec.gardee(), [{ jour: DIMANCHE_1, nettes: 0, avant: 0 }], 'une relecture n’ajoute jamais de tension');
        assert.deepEqual(await sans.gardee(), [{ jour: DIMANCHE_1, nettes: 0, avant: 0 }]);
        for (const x of [sans, avec]) await x.repondre(SEMAINE_DU_1ER);
        s.horloge.regler(A_PARIS(DIMANCHE_2, 18, 5));
        // Rouverte ou non : rien n'est perdu, la tension devenue nette se dit le dimanche suivant.
        assert.equal(await sans.texte(), NETTE);
        assert.equal(await avec.texte(), NETTE);
      } finally {
        await sans.fin();
        await avec.fin();
      }
    });

    test('la ligne : un interblocage ou une place effacée la fait rejouer et la garde ; au rejeu, l’erreur est avalée et la révélation servie (troisième tour, B et F)', async () => {
      // Un déclencheur d'essai fait échouer l'écriture de la ligne de Rania autant de fois que voulu, avec le code voulu
      // (le compte est une séquence, que l'annulation n'annule pas). Rien d'autre ne s'écrit à 18h05 : la ligne seule.
      const x = await lecteur('Rania', 7, rangs(1, 8));
      await base.admin.query(`CREATE SEQUENCE essai_ligne_compte;
        CREATE TABLE essai_ligne (code text NOT NULL, fois int NOT NULL, cible uuid NOT NULL);
        CREATE FUNCTION essai_ligne() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path FROM CURRENT AS $f$
          DECLARE e record;
          BEGIN
            SELECT code, fois, cible INTO e FROM essai_ligne LIMIT 1;
            IF NEW.joueur_id = e.cible AND nextval('essai_ligne_compte') <= e.fois THEN RAISE EXCEPTION 'essai' USING ERRCODE = e.code; END IF;
            RETURN NEW;
          END $f$;
        CREATE TRIGGER essai_ligne BEFORE INSERT OR UPDATE ON portrait_dimanche FOR EACH ROW EXECUTE FUNCTION essai_ligne();`);
      const essai = async (code: string, fois: number) => {
        await base.admin.query('DELETE FROM portrait_dimanche WHERE joueur_id = $1', [n('Rania').id]);
        await base.admin.query('TRUNCATE essai_ligne');
        await base.admin.query('INSERT INTO essai_ligne (code, fois, cible) VALUES ($1, $2, $3)', [code, fois, n('Rania').id]);
        await base.admin.query("SELECT setval('essai_ligne_compte', 1, false)");
        const avant = { rejeux: ecrites('"erreur":"rejouee:'), journal: ecrites(`"erreur":"lecture_gardee:${code}"`) };
        s.horloge.regler(A_PARIS(DIMANCHE_1, 18, 5));
        const r = await appel('Rania', 'GET', '/api/revelation');
        return {
          statut: r.statut,
          phrase: r.statut === 200 ? (phrase(r.json.donnees as Revelation)?.phrase ?? null) : null,
          rejeux: ecrites('"erreur":"rejouee:') - avant.rejeux,
          journal: ecrites(`"erreur":"lecture_gardee:${code}"`) - avant.journal,
          gardee: await x.gardee(),
        };
      };
      try {
        for (const code of ['40P01', '23503']) {
          // Une fois : rejouée, la ligne gardée, rien au journal de la ligne (B).
          assert.deepEqual(await essai(code, 1),
            { statut: 200, phrase: NETTE, rejeux: 1, journal: 0, gardee: [{ jour: DIMANCHE_1, nettes: 1, avant: 0 }] }, `${code}, une fois`);
          // Deux fois : un seul rejeu ; au rejeu, l'erreur est avalée, la révélation servie, le code au journal, sans
          // identifiant ; la ligne n'est pas gardée (F).
          assert.deepEqual(await essai(code, 2), { statut: 200, phrase: NETTE, rejeux: 1, journal: 1, gardee: [] }, `${code}, deux fois`);
        }
        const lignes = s.journal.filter((l) => l.includes('lecture_gardee')).join('');
        for (const v of [n('Rania').id, n('Rania').pseudo, x.cercle.id]) assert.ok(!lignes.includes(v), v);
      } finally {
        await base.admin.query('DROP TRIGGER essai_ligne ON portrait_dimanche; DROP FUNCTION essai_ligne(); DROP TABLE essai_ligne; DROP SEQUENCE essai_ligne_compte;');
        await x.fin();
      }
    });

    test('un droit retiré sur nettes_avant (un code d’avant qui a démarré après celui-ci) : la révélation est servie, une ligne au journal, la phrase reste la même', async () => {
      const x = await lecteur('Olga', 6, rangs(1, 8));
      const role = nomRole('jeu');
      await base.admin.query(`REVOKE UPDATE (nettes_avant) ON portrait_dimanche FROM ${role}`);
      try {
        // Sans ligne, la première lecture la garde quand même : l'insertion ne demande pas ce droit.
        s.horloge.regler(A_PARIS(DIMANCHE_1, 18, 5));
        assert.equal(await x.texte(), NETTE);
        assert.deepEqual(await x.gardee(), [{ jour: DIMANCHE_1, nettes: 1, avant: 0 }]);
        // Le même dimanche, ses tensions nettes changent : la mise à jour ne nomme pas `nettes_avant`, passe sans ce droit,
        // et `nettes_avant` reste 0 (troisième tour, A). Pour les faire changer : une de ses réponses retirée (W passe de 8 à
        // 7, sécurité / liberté n'est plus nette). Rendue ensuite, la sécurité redevient nette après la première lecture :
        // elle attend le dimanche suivant, et la relecture n'écrit rien (Game design, 24 décembre, option 1).
        const echecs = ecrites('"erreur":"lecture_gardee:');
        await base.admin.query('DELETE FROM reponse WHERE joueur_id = $1 AND texte_id = $2', [n('Olga').id, T(8)]);
        s.horloge.regler(A_PARIS(DIMANCHE_1, 18, 30));
        await x.texte();
        assert.deepEqual(await x.gardee(), [{ jour: DIMANCHE_1, nettes: 0, avant: 0 }], 'la ligne passe, nettes_avant reste 0');
        await x.repondre([8]);
        s.horloge.regler(A_PARIS(DIMANCHE_1, 21));
        assert.equal(await x.texte(), SEMAINE);
        assert.deepEqual(await x.gardee(), [{ jour: DIMANCHE_1, nettes: 0, avant: 0 }]);
        assert.equal(ecrites('"erreur":"lecture_gardee:') - echecs, 0, 'aucune ligne lecture_gardee');
        await x.repondre(SEMAINE_DU_1ER);
        // Une ligne d'un dimanche d'avant : la remplacer demande ce droit. 42501 ; la révélation est servie, avec ses titres.
        // Sortie de la ligne le 25 octobre au soir, la sécurité est annoncée de nouveau.
        const avant = ecrites('"erreur":"lecture_gardee:42501"');
        s.horloge.regler(A_PARIS(DIMANCHE_2, 18, 15));
        assert.equal(await x.texte(), NETTE);
        assert.equal(ecrites('"erreur":"lecture_gardee:42501"') - avant, 1);
        assert.deepEqual(await x.gardee(), [{ jour: DIMANCHE_1, nettes: 0, avant: 0 }], 'la ligne ne bouge pas');
        assert.deepEqual((await base.admin.query('SELECT titres_calcules AS f FROM journee_cercle WHERE cercle_id = $1 AND jour = $2',
          [x.cercle.id, DIMANCHE_2])).rows, [{ f: true }], 'les titres se figent quand même');
        // Relue : la même phrase, et un nouvel essai.
        s.horloge.regler(A_PARIS(DIMANCHE_2, 18, 20));
        assert.equal(await x.texte(), NETTE);
        assert.equal(ecrites('"erreur":"lecture_gardee:42501"') - avant, 2);
        await base.admin.query(`GRANT UPDATE (nettes_avant) ON portrait_dimanche TO ${role}`);
        // Le droit rendu : la ligne passe à ce dimanche, la phrase ne change pas.
        s.horloge.regler(A_PARIS(DIMANCHE_2, 18, 30));
        assert.equal(await x.texte(), NETTE);
        assert.deepEqual(await x.gardee(), [{ jour: DIMANCHE_2, nettes: 1, avant: 0 }]);
        assert.equal(ecrites('"erreur":"lecture_gardee:42501"') - avant, 2);
        const lignes = s.journal.filter((l) => l.includes('lecture_gardee')).join('');
        for (const v of [n('Olga').id, n('Olga').pseudo, x.cercle.id]) assert.ok(!lignes.includes(v), v);
      } finally {
        await base.admin.query(`GRANT UPDATE (nettes_avant) ON portrait_dimanche TO ${role}`);
        await x.fin();
      }
    });
  });

  describe('Le Fidèle : tous les textes que la semaine a eus (règle 12 ; Game design, 23 décembre, partie 3)', () => {
    // La semaine normale (sept textes) : le 1er novembre, Yann à six réponses n'est pas Fidèle, à sept il l'est (plus haut).
    const DIMANCHE_3 = JOUR(22); // 8 novembre
    const DIMANCHE_4 = JOUR(29); // 15 novembre
    const repondus = async (semaine: string, l: readonly (readonly [string, number])[]) => {
      for (const [nom, k] of l) {
        await base.admin.query(
          `INSERT INTO compte_semaine (cercle_id, membre_id, semaine, points, raisons_trouvees, tentatives_subies, erreurs_subies, jours_avec_cartes,
             erreurs_faites, passes_faites, textes_repondus) VALUES ($1, $2, $3, 0, 0, 0, 0, 0, 0, 0, $4)`, [AUTRE.id, membre(AUTRE.id, nom), semaine, k]);
      }
    };
    // « Autre » éveillé ces dimanches-là (la ligne que pose eveil.ts, lot 2) : seuls les textes décident.
    const eveiller = (jour: string) =>
      base.admin.query('INSERT INTO journee_cercle (cercle_id, jour, eveille) VALUES ($1, $2, true) ON CONFLICT (cercle_id, jour) DO NOTHING', [AUTRE.id, jour]);
    const fideles = async (jour: string) => (await titresEnBase(AUTRE.id, jour)).filter((x) => x.sorte === 'fidele').map((x) => x.membre);

    test('une semaine de six textes (un jour sans texte) : qui a répondu aux six est Le Fidèle ; cinq ne suffisent pas', async () => {
      await base.admin.query('DELETE FROM calendrier WHERE jour = $1', [JOUR(19)]);
      await repondus(DIMANCHE_3, [['Yann', 6], ['Xavier', 5]]);
      await eveiller(DIMANCHE_3);
      s.horloge.regler(A_PARIS(DIMANCHE_3, 18, 11));
      const r = await revelation('Zoe');
      assert.deepEqual(r.etapes.filter((e) => e.type === 'titre'), [fideleYannDe()]);
      assert.deepEqual(await fideles(DIMANCHE_3), [membre(AUTRE.id, 'Yann')]);
    });

    test('une semaine sans aucun texte : pas de Fidèle, ni dans la révélation, ni par le planificateur', async () => {
      await base.admin.query('DELETE FROM calendrier WHERE jour BETWEEN $1::date - 6 AND $1::date', [DIMANCHE_4]);
      await eveiller(DIMANCHE_4);
      s.horloge.regler(A_PARIS(DIMANCHE_4, 18, 11));
      const r = await appel('Zoe', 'GET', '/api/revelation');
      assert.equal(r.json.erreur, 'rien_a_reveler', r.texte);
      const lignes: string[] = [];
      await figerLesTitresEnAttente({ garde: null, pools: { jeu: base.module('jeu'), menage: base.module('menage') }, hasard: tirageDuServeur(s.config.secretSession),
        journal: creerJournal((x) => lignes.push(x)), maintenant: A_PARIS(DIMANCHE_4, 18, 12), cle: CLE_REPONSES_TEST });
      assert.deepEqual((await base.admin.query('SELECT eveille, titres_calcules FROM journee_cercle WHERE cercle_id = $1 AND jour = $2',
        [AUTRE.id, DIMANCHE_4])).rows, [{ eveille: true, titres_calcules: true }]);
      assert.deepEqual(await fideles(DIMANCHE_4), []);
    });
  });

  // En dernier : Paul quitte « Amis ».
  test('un titulaire part pendant que le planificateur attend le verrou du cercle : son Pas de Côté ne s’écrit pas, sans erreur', async () => {
    // Le Pas de Côté de jeudi dans « Amis » (Léa et Paul), retiré pour que le planificateur le refige. Un départ tient le
    // verrou du cercle ; le planificateur a lu les membres, calculé Léa et Paul, et attend. Paul part. Le planificateur
    // relit les membres restés : il écrit Léa seule, sans erreur de clé étrangère.
    await base.admin.query("DELETE FROM titre WHERE cercle_id = $1 AND jour = $2 AND sorte = 'pas_de_cote'", [AMIS.id, JEUDI]);
    const lignes: string[] = [];
    const depart = await base.admin.connect();
    try {
      await depart.query('BEGIN');
      await depart.query("SELECT pg_advisory_xact_lock(hashtextextended('cercle:' || $1::uuid::text, 0))", [AMIS.id]);
      const planificateur = figerLesPasDeCoteEnAttente({ garde: null, pools: { jeu: base.module('jeu'), menage: base.module('menage') }, cle: CLE_REPONSES_TEST,
        journal: creerJournal((x) => lignes.push(x)), maintenant: A_PARIS(VENDREDI, 17) });
      const fin = Date.now() + 10_000;
      while (((await base.admin.query("SELECT 1 FROM pg_locks WHERE locktype = 'advisory' AND NOT granted AND objsubid = 1")).rowCount ?? 0) < 1) {
        if (Date.now() > fin) throw new Error('le planificateur n’attend pas le verrou du cercle');
        await new Promise((r) => setTimeout(r, 25));
      }
      await depart.query('DELETE FROM membre WHERE id = $1', [membre(AMIS.id, 'Paul')]);
      await depart.query('COMMIT');
      await planificateur;
    } finally {
      depart.release();
    }
    assert.deepEqual(lignes.filter((l) => l.includes('"evenement":"erreur"')), []);
    assert.deepEqual(await titresEnBase(AMIS.id, JEUDI), pasDeCoteEnBase(AMIS.id, ['Lea'], T(11)));
  });

  test('une lecture qui finit en interblocage ou sur une place effacée se rejoue une fois ; deux fois, l’erreur reste', async () => {
    // Un déclencheur d'essai fait échouer l'écriture du Pas de Côté de Léa (jeudi, « Amis ») autant de fois que voulu,
    // avec le code voulu. Le compte des échecs est une séquence : la transaction annulée ne l'annule pas.
    await base.admin.query(`CREATE SEQUENCE essai_rejeu_compte;
      CREATE TABLE essai_rejeu (code text NOT NULL, fois int NOT NULL);
      CREATE FUNCTION essai_rejeu() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path FROM CURRENT AS $f$
        DECLARE e record;
        BEGIN
          SELECT code, fois INTO e FROM essai_rejeu LIMIT 1;
          IF e.code IS NOT NULL AND nextval('essai_rejeu_compte') <= e.fois THEN RAISE EXCEPTION 'essai' USING ERRCODE = e.code; END IF;
          RETURN NEW;
        END $f$;
      CREATE TRIGGER essai_rejeu BEFORE INSERT ON titre FOR EACH ROW EXECUTE FUNCTION essai_rejeu();`);
    const rejeux = () => s.journal.filter((l) => l.includes('"erreur":"rejouee:')).length;
    const essai = async (code: string, fois: number) => {
      await base.admin.query("DELETE FROM titre WHERE cercle_id = $1 AND jour = $2 AND sorte = 'pas_de_cote'", [AMIS.id, JEUDI]);
      await base.admin.query('TRUNCATE essai_rejeu');
      await base.admin.query('INSERT INTO essai_rejeu (code, fois) VALUES ($1, $2)', [code, fois]);
      await base.admin.query("SELECT setval('essai_rejeu_compte', 1, false)");
      const avant = rejeux();
      const r = await appel('Lea', 'GET', '/api/revelation');
      return { r, rejeux: rejeux() - avant };
    };
    s.horloge.regler(A_PARIS(JEUDI, 18, 30));
    try {
      for (const code of ['40P01', '23503']) {
        const { r, rejeux: n } = await essai(code, 1);
        assert.equal(r.statut, 200, `${code} : ${r.texte}`);
        assert.deepEqual(badges(r.json.donnees as Revelation), [badge(AMIS, 'pas_de_cote', ['Lea'])]);
        assert.equal(n, 1, code);
        assert.deepEqual(await titresEnBase(AMIS.id, JEUDI), pasDeCoteEnBase(AMIS.id, ['Lea'], T(11)));
      }
      const deuxFois = await essai('40P01', 2);
      assert.equal(deuxFois.r.statut, 500, 'rejouée une fois seulement');
      assert.equal(deuxFois.rejeux, 1);
      const autre = await essai('23505', 1);
      assert.equal(autre.r.statut, 500, 'une autre erreur ne se rejoue pas');
      assert.equal(autre.rejeux, 0);
    } finally {
      await base.admin.query(`DROP TRIGGER essai_rejeu ON titre; DROP FUNCTION essai_rejeu(); DROP TABLE essai_rejeu; DROP SEQUENCE essai_rejeu_compte;`);
    }
  });

  test('le planificateur rattrape Le Pas de Côté des trois révélations d’avant la dernière, pas plus', async () => {
    // Revue du lot 3, constat 10 : un serveur arrêté plusieurs jours. Celui de jeudi dans « Famille », retiré, se refige
    // quand jeudi est la troisième révélation d'avant la dernière ; la quatrième, non.
    const avant = await titresEnBase(FAMILLE.id, JEUDI);
    assert.ok(avant.length > 0);
    await base.admin.query("DELETE FROM titre WHERE cercle_id = $1 AND jour = $2 AND sorte = 'pas_de_cote'", [FAMILLE.id, JEUDI]);
    const lignes: string[] = [];
    const planificateur = (jour: string) => figerLesPasDeCoteEnAttente({ garde: null, pools: { jeu: base.module('jeu'), menage: base.module('menage') },
      cle: CLE_REPONSES_TEST, journal: creerJournal((x) => lignes.push(x)), maintenant: A_PARIS(jour, 4, 6) });
    // Le matin du jour J + 5, la dernière révélation est celle de J + 4 : jeudi est la quatrième d'avant.
    await planificateur(ajouterJours(JEUDI, 5));
    assert.deepEqual(await titresEnBase(FAMILLE.id, JEUDI), []);
    await planificateur(ajouterJours(JEUDI, 4));
    assert.deepEqual(await titresEnBase(FAMILLE.id, JEUDI), avant);
    assert.deepEqual(lignes.filter((l) => l.includes('"evenement":"erreur"')), []);
  });
});

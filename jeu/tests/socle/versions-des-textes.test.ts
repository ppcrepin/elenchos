// Les versions d'un texte corrigé, datées par jour de jeu (règle 20, « Quand » ; la migration des versions ; Back-end,
// 24 décembre 2026, second avis sur les corrections du lundi, voie (c), et sa relecture de la règle 20, point 2), sur
// une base d'essai, par de vrais imports et par le vrai serveur HTTP :
// - une correction faite le lundi à 20h (un retrait et une étiquette corrigée) compte à partir du jour de jeu du mardi :
//   Le Pas de Côté de la révélation du lundi est le même dans un cercle lu à 18h05, dans un cercle ouvert pour la
//   première fois à 21h et dans un cercle que le planificateur fige le mardi à 4h, sans la correction ; Moi la prend
//   tout de suite (le piège 1 de Back-end) ; la même correction faite la nuit, le mardi à 2h, compte aussi à partir du
//   mardi : le même Pas de Côté dans un cercle ouvert pour la première fois à 2h30 (Tim ; revue du lot 3, huitième
//   tour, remarque 5) ;
// - un retrait fait le samedi à 20h compte à partir du jour de jeu du dimanche : la révélation du samedi ne le voit
//   dans aucun cercle (lu à 18h05, ouvert à 21h, figé par le planificateur le dimanche à 4h), la phrase du dimanche le
//   voit (Back-end, relecture de la règle 20, Limites) ;
// - deux corrections d'étiquette du même texte, le lundi à 10h puis le mardi à 10h : une ligne par version ; la phrase
//   du dimanche, relue le lundi matin, ne voit pas la première, et Moi la prend tout de suite ; Le Pas de Côté du lundi
//   la voit, à la lecture de 18h05 comme au rattrapage du planificateur le mercredi, qui ne voit pas la seconde et
//   n'écrit rien de neuf ; un import relancé sans changement ne fait rien (Back-end, second avis, Limites) ;
// - le rattrapage lit la version la plus ancienne : deux étiquettes du texte du samedi, le lundi à 10h puis le mardi à
//   10h ; le mercredi à 4h05, le planificateur fige la révélation du dimanche d'un cercle jamais ouvert sur le texte tel
//   qu'il était le dimanche, avec Le Pas de Côté, que chacune des deux corrections ôterait (Marc ; revue du lot 3,
//   huitième tour, constat 3) ;
// - deux corrections d'étiquette du même texte le même jour de jeu, le lundi à 10h puis à 14h : la première version
//   remplacée reste, et la phrase du dimanche, lue pour la première fois à 14h30, lit le texte tel qu'il était le
//   dimanche, avant les deux ; Moi lit la seconde (Sophie ; revue du lot 3, huitième tour, remarque 4).
// Chaque test a sa propre base, son lot et son serveur : aucun ne lit ce qu'un autre a laissé (revue du lot 3, huitième
// tour, remarque 8). Le décor : un lot inventé, importé tel quel ; le texte de rang k (« T{k+3} ») est celui du jour de
// jeu P + k ; P est un jeudi, et le jour P + k est un dimanche quand k vaut 3 modulo 7. Le rang k porte la tension
// S, EM, SR, P, T, SO, EP, L selon (k − 1) modulo 8, et son sens vaut ⌊(k − 1) / 8⌋ modulo 2 (outils/lot-invente.ts).
// Textes, joueurs et réponses sont inventés (lot inventé, jamais le vrai lot).

import assert from 'node:assert/strict';
import { afterEach, beforeEach, describe, test } from 'node:test';
import { enTransaction } from '../../src/base/connexion.ts';
import type { EtapeRevelation, FichierTextes, Revelation } from '../../src/contrat.ts';
import { F } from '../../src/regles/fraction.ts';
import { curseurDepuis } from '../../src/regles/portrait.ts';
import { motPole, sansArticle } from '../../src/regles/tensions.ts';
import type { CodeTension } from '../../src/regles/types.ts';
import { texteAu } from '../../src/serveur/badges.ts';
import { empreinteDuTexte } from '../../src/serveur/controles-textes.ts';
import { b64url, chiffrerReponse } from '../../src/serveur/crypto.ts';
import { ajouterJours, instantParis, partiesParis } from '../../src/serveur/horloge.ts';
import { creerJournal } from '../../src/serveur/journal.ts';
import { typographier } from '../../src/serveur/phrases.ts';
import { curseurAffiche } from '../../src/serveur/routes/entree.ts';
import { figerLesPasDeCoteEnAttente } from '../../src/serveur/routes/revelation.ts';
import { ouvrirSession } from '../../src/serveur/sessions.ts';
import { importerLot, lireTexte, type TexteGarde } from '../../src/serveur/textes.ts';
import { lotInvente } from '../../outils/lot-invente.ts';
import { baseDeTest, CLE_REPONSES_TEST, nouveauJoueur, type BaseDeTest, type Joueur } from './aides.ts';
import { ADRESSE_PUBLIQUE, serveurDeTest, type ServeurDeTest } from './aides-serveur.ts';

/** `GET /api/revelation` est lue par une page de la porte web de cette version (CONTRAT.md, partie 12, C3) : un écran
 *  qui sait dessiner la phrase de la semaine sans curseur (`connaitPhraseSansCurseur`). Une application ou une page
 *  d'avant ne la reçoit pas : phrase-semaine.test.ts, « une application d'avant… ». */
const ENTETES_WEB = { 'elenchos-porte': 'web', 'elenchos-ecrans': '1', 'sec-fetch-site': 'same-origin' } as const;
const PAR_LA_PORTE = (chemin: string) => (chemin === '/api/revelation' ? { origine: ADRESSE_PUBLIQUE, entetes: ENTETES_WEB } : {});

const P = '2026-10-15'; // un jeudi
const JOUR = (k: number) => ajouterJours(P, k);
const T = (rang: number) => `T${String(rang + 3).padStart(2, '0')}`;
const A_PARIS = (jour: string, h: number, m = 0) => instantParis(jour, h, m);
const ORDRE: readonly CodeTension[] = ['S', 'EM', 'SR', 'P', 'T', 'SO', 'EP', 'L'];
/** Les rangs d'une tension (la tension du rang k : (k − 1) modulo 8), de `de` à `a`. */
const RANGS = (tension: CodeTension, de: number, a: number) =>
  Array.from({ length: a - de + 1 }, (_x, i) => de + i).filter((k) => ORDRE[(k - 1) % 8] === tension);
const RANGS_S = (jusqua: number) => RANGS('S', 1, jusqua);
/** La phrase d'une tension nette (règle 18, forme 1). */
const NETTE = (t: CodeTension, pole: 0 | 1) =>
  typographier(`Entre ${sansArticle(motPole(t, 0))} et ${sansArticle(motPole(t, 1))}, tu choisis le plus souvent ${motPole(t, pole)}.`);

type Etape<K extends EtapeRevelation['type']> = Extract<EtapeRevelation, { type: K }>;
type IdRaison = 'r1' | 'r2' | 'r3' | 'r4';

/** Une correction : la sorte de l'erratum, et ce qu'elle change dans le texte du lot. */
type Correction = { readonly rang: number; readonly sorte: 'etiquette' | 'repondu'; readonly changer: (t: any) => void };
/** L'étiquette corrigée du lundi à 20h : R1 croise (le pôle de l'autre côté), R2 porte le sens, R4 croise. Favorable ·
 *  R1 n'est plus un arbitrage (tiraillé), et le texte tient C13 : une raison attendue de chaque côté, une croisée de
 *  chaque côté. */
const CROISEE = (t: any) => {
  const s = t.sens as 0 | 1;
  t.raisons.find((r: any) => r.id === 'r1').pole = 1 - s;
  t.raisons.find((r: any) => r.id === 'r2').pole = s;
  t.raisons.find((r: any) => r.id === 'r4').pole = s;
};
/** Les pôles de R2 et R4, d'abord sans pôle (le lot inventé). K1, le lundi : R2 porte le sens, R4 l'autre pôle (toutes
 *  attendues). K2, le mardi : l'inverse (R2 et R4 croisent). C13 tient dans les deux cas. */
const POLES_R2_R4 = (r2: 'sens' | 'autre', r4: 'sens' | 'autre') => (t: any) => {
  const s = t.sens as 0 | 1;
  t.raisons.find((r: any) => r.id === 'r2').pole = r2 === 'sens' ? s : 1 - s;
  t.raisons.find((r: any) => r.id === 'r4').pole = r4 === 'sens' ? s : 1 - s;
};
const K1 = POLES_R2_R4('sens', 'autre');
const K2 = POLES_R2_R4('autre', 'sens');
/** Le rattrapage : R3, attendue (le pôle contraire au sens), d'abord. L1, le lundi : R3 croise (le pôle du sens), R2 et
 *  R4 portent le pôle contraire. L2, le mardi : R2 et R3 sans pôle, R4 garde le pôle contraire. Défavorable · R3 est un
 *  arbitrage dans le lot, tiraillé sous L1, un penchant sous L2. C13 tient dans les trois cas. */
const L1 = (t: any) => {
  const s = t.sens as 0 | 1;
  t.raisons.find((r: any) => r.id === 'r2').pole = 1 - s;
  t.raisons.find((r: any) => r.id === 'r3').pole = s;
  t.raisons.find((r: any) => r.id === 'r4').pole = 1 - s;
};
const L2 = (t: any) => {
  const s = t.sens as 0 | 1;
  t.raisons.find((r: any) => r.id === 'r2').pole = 'aucun';
  t.raisons.find((r: any) => r.id === 'r3').pole = 'aucun';
  t.raisons.find((r: any) => r.id === 'r4').pole = 1 - s;
};

describe('les versions d’un texte corrigé, datées par jour de jeu (règle 20, voie (c))', () => {
  let base: BaseDeTest;
  let s: ServeurDeTest;
  let courant: FichierTextes;
  const J: Record<string, Joueur> = {};
  const jetons = new Map<string, string>();
  const n = (nom: string) => J[nom] as Joueur;

  const appel = async (nom: string, chemin: string) => {
    let jeton = jetons.get(nom);
    if (!jeton) {
      jeton = await enTransaction(base.module('comptes'), {}, (c) =>
        ouvrirSession(c, s.config.secretSession as Buffer, n(nom).id, new Date('2027-03-01T00:00:00Z')));
      jetons.set(nom, jeton);
    }
    return s.demande('GET', chemin, { jeton, ...PAR_LA_PORTE(chemin) });
  };
  const revelation = async (nom: string, quand: Date): Promise<Revelation> => {
    s.horloge.regler(quand);
    const r = await appel(nom, '/api/revelation');
    assert.equal(r.statut, 200, r.texte);
    return r.json.donnees as Revelation;
  };
  const pasDeCote = (r: Revelation) => r.etapes.filter((e): e is Etape<'badge'> => e.type === 'badge' && e.badge === 'pas_de_cote')
    .map((e) => [e.cercle.nom, e.titulaires.map((v) => v.pseudo)]);
  const titres = async (jour: string) => (await base.admin.query<{ cercle: string; joueur: string; texte: string }>(
    `SELECT k.intitule AS cercle, j.pseudo AS joueur, t.texte_id AS texte FROM titre t JOIN cercle k ON k.id = t.cercle_id
       JOIN membre m ON m.id = t.membre_id JOIN joueur j ON j.id = m.joueur_id
      WHERE t.sorte = 'pas_de_cote' AND t.jour = $1 ORDER BY 1, 2`, [jour])).rows;
  const curseurDeMoi = async (nom: string, tension: string, quand: Date) => {
    s.horloge.regler(quand);
    const r = await appel(nom, '/api/moi');
    assert.equal(r.statut, 200, r.texte);
    const { touche: _t, ...curseur } = (r.json.donnees.curseurs as { tension: string; touche: boolean }[]).find((x) => x.tension === tension)!;
    return curseur;
  };
  const planificateur = (quand: Date) => figerLesPasDeCoteEnAttente({
    badgesDepuis: null, pools: { jeu: base.module('jeu'), menage: base.module('menage') }, cle: CLE_REPONSES_TEST, journal: creerJournal(() => {}), maintenant: quand,
  });

  /** Importe le lot courant avec ces corrections, à l'instant donné ; le lot importé devient le lot courant. */
  const corriger = async (maintenant: Date, corrections: readonly Correction[]) => {
    const lot = structuredClone(courant) as any;
    for (const k of corrections) {
      const t = lot.textes.find((x: any) => x.id === T(k.rang));
      k.changer(t);
      // L'heure dans le texte : deux corrections du même jour ont deux errata différents (C30).
      const h = partiesParis(maintenant);
      const heure = `${String(h.heure).padStart(2, '0')}h${String(h.minute).padStart(2, '0')}`;
      t.erratum = { date: h.dateISO, sorte: k.sorte, texte: `Une correction inventée du rang ${k.rang}, faite à ${heure}.` };
    }
    for (const t of lot.textes) t.empreinte = empreinteDuTexte(t);
    const r = await importerLot(base.module('proprietaire'), {
      octets: Buffer.from(JSON.stringify(lot)), confirmations: new Set(), premierJour: P, maintenant, enLigne: false,
    });
    assert.equal(r.issue, 'importe', r.issue === 'refuse' ? `${r.controle} ${r.motif}` : '');
    courant = lot as FichierTextes;
  };
  const versions = async () => (await base.admin.query<{ texte: string; le: string }>(
    'SELECT texte_id AS texte, remplacee_le::text AS le FROM texte_version ORDER BY 1, 2')).rows;
  const retire = async (rang: number) => (await base.admin.query<{ le: string | null }>(
    'SELECT retire_des_portraits_le::text AS le FROM texte WHERE id = $1', [T(rang)])).rows[0]?.le;

  /** Le texte tel que l'import l'a gardé : l'ordre d'affichage de ses raisons (une réponse garde le rang affiché). */
  const textes = new Map<string, TexteGarde>();
  const texte = async (id: string) => {
    if (!textes.has(id)) textes.set(id, (await enTransaction(base.module('jeu'), {}, (c) => lireTexte(c, id), { lectureSeule: true }))!);
    return textes.get(id) as TexteGarde;
  };
  /** Une réponse : Favorable (4) ou Défavorable (2), avec la raison d'identifiant donné, ou sans raison. */
  const reponse = async (id: string, cote: 'fav' | 'def', raison: IdRaison | 'aucune') => {
    const t = await texte(id);
    return { position: cote === 'fav' ? 4 : 2, raison: raison === 'aucune' ? 0 : t.ordreRaisons.indexOf(raison) + 1 };
  };
  /** Un arbitrage net vers le pôle donné : Favorable · R1 si c'est le sens du texte, Défavorable · R3 sinon. */
  const arbitrage = async (id: string, pole: 0 | 1) => ((await texte(id)).sens === pole ? reponse(id, 'fav', 'r1') : reponse(id, 'def', 'r3'));
  const repondre = async (nom: string, id: string, r: { position: number; raison: number }) => {
    await base.admin.query('INSERT INTO reponse (joueur_id, texte_id, moment, chiffre, consentement_id) VALUES ($1, $2, $3, $4, $5)',
      [n(nom).id, id, ['T01', 'T02', 'T03'].includes(id) ? 'entree' : 'jour', chiffrerReponse(CLE_REPONSES_TEST, n(nom).id, id, r as never), n(nom).consentement]);
  };
  /** Des joueurs, chacun avec la première lettre de son nom pour rond. */
  const joueurs = async (...noms: string[]) => {
    for (const nom of noms) J[nom] = await nouveauJoueur(base, nom, nom[0] as string);
  };
  /** La phrase de la semaine d'une révélation ; null sans phrase. */
  const phrase = (r: Revelation) => r.etapes.find((e): e is Etape<'phrase_semaine'> => e.type === 'phrase_semaine')?.phrase ?? null;
  const gardee = async (nom: string) => (await base.admin.query<{ jour: string; nettes: number; avant: number | null }>(
    'SELECT jour::text AS jour, nettes, nettes_avant AS avant FROM portrait_dimanche WHERE joueur_id = $1', [n(nom).id])).rows;
  /** Un cercle, ses membres arrivés bien avant (le 5 octobre). Les cercles sont comptés par test. */
  let cercles = 0;
  const cercle = async (nom: string, membres: readonly string[]) => {
    cercles += 1;
    const id = `00000000-0000-4000-8000-0000000c20${String(cercles).padStart(2, '0')}`;
    await base.admin.query("INSERT INTO cercle (id, intitule, entree_1, entree_2, entree_3) VALUES ($1, $2, 'T01', 'T02', 'T03')", [id, nom]);
    for (const [i, m] of membres.entries()) {
      await base.admin.query('INSERT INTO membre (id, cercle_id, joueur_id, rond, createur, arrive_le) VALUES (gen_random_uuid(), $1, $2, $3, $4, $5)',
        [id, n(m).id, n(m).rond, i === 0, new Date(Date.UTC(2026, 9, 5, 8, cercles, i))]);
    }
  };

  // Une base neuve par test, le lot importé tel quel, un serveur : rien ne passe d'un test à l'autre.
  beforeEach(async () => {
    for (const nom of Object.keys(J)) delete J[nom];
    jetons.clear();
    textes.clear();
    cercles = 0;
    base = await baseDeTest('roles');
    courant = lotInvente({ jours: 93, premierJour: P });
    const r = await importerLot(base.module('proprietaire'), {
      octets: Buffer.from(JSON.stringify(courant)), confirmations: new Set(), premierJour: P, maintenant: new Date('2026-10-01T08:00:00Z'), enLigne: false,
    });
    assert.equal(r.issue, 'importe');
    await base.module('proprietaire').query('INSERT INTO carte_accord (version, empreinte, nouvel_accord) VALUES (1, $1, true)', ['c'.repeat(64)]);
    s = await serveurDeTest(base, A_PARIS(JOUR(1), 8), { CLE_REPONSES: b64url(CLE_REPONSES_TEST), VOIE_WEB: 'oui' });
  });
  afterEach(async () => {
    await s?.fin();
    await base?.fin();
  });

  test('une correction faite le lundi à 20h compte à partir du mardi : le même Pas de Côté le lundi soir dans un cercle lu à 18h05, un cercle ouvert à 21h et un cercle figé par le planificateur à 4h ; Moi la prend tout de suite (Tom ; piège 1)', async () => {
    // Le dimanche 27 décembre (rang 73) porte sur S, révélé le lundi 28. Tom : dix sécurités nettes (l'entrée et les
    // rangs S de 1 à 65), puis une liberté au rang 73 : Le Pas de Côté, révélé le lundi. Le lundi à 20h, une correction
    // en deux textes : le rang 73 sort des portraits (`repondu`), et l'étiquette du rang 65 change, si bien que sa
    // sécurité n'est plus un arbitrage. Chacune, seule, ôterait Le Pas de Côté : elles comptent à partir du mardi.
    assert.equal(partiesParis(A_PARIS(JOUR(74), 12)).jourSemaine, 0, 'le rang 74 tombe un lundi');
    await joueurs('Tom', 'Yves', 'Alix', 'Zelie', 'Basile', 'Chloe', 'Denis');
    await cercle('Lu-a-18h05', ['Tom', 'Yves', 'Alix']);
    await cercle('Ouvert-a-21h', ['Tom', 'Zelie', 'Basile']);
    await cercle('Fige-a-4h', ['Tom', 'Chloe', 'Denis']);
    await repondre('Tom', 'T01', await arbitrage('T01', 0));
    for (const k of RANGS_S(65)) await repondre('Tom', T(k), await arbitrage(T(k), 0));
    await repondre('Tom', T(73), await arbitrage(T(73), 1));
    for (const x of ['Yves', 'Alix', 'Zelie', 'Basile', 'Chloe', 'Denis']) await repondre(x, T(73), await arbitrage(T(73), 0));
    const lundi = JOUR(74);
    const attendu = [['Fige-a-4h', 'Tom'], ['Lu-a-18h05', 'Tom'], ['Ouvert-a-21h', 'Tom']].map(([cercle, joueur]) => ({ cercle, joueur, texte: T(73) }));

    assert.deepEqual(pasDeCote(await revelation('Yves', A_PARIS(lundi, 18, 5))), [['Lu-a-18h05', ['Tom']]]);
    await corriger(A_PARIS(lundi, 20), [
      { rang: 73, sorte: 'repondu', changer: (t) => { t.lignes[1] = 'Une ligne vraiment corrigée, le lundi soir.'; } },
      { rang: 65, sorte: 'etiquette', changer: CROISEE },
    ]);
    // Moi la prend tout de suite : sécurité, l'entrée et huit rangs (1 à 57), sans le rang 65 (tiraillé) ni le rang 73.
    assert.deepEqual(await curseurDeMoi('Tom', 'S', A_PARIS(lundi, 20, 30)), curseurAffiche('S', curseurDepuis(9, 0)));
    assert.deepEqual(pasDeCote(await revelation('Zelie', A_PARIS(lundi, 21))), [['Ouvert-a-21h', ['Tom']]]);
    await planificateur(A_PARIS(JOUR(75), 4, 5));
    assert.deepEqual(await titres(lundi), attendu);
    // Le mardi, Tom voit sa révélation du lundi : Le Pas de Côté dans ses trois cercles.
    const tom = await revelation('Tom', A_PARIS(JOUR(75), 10));
    assert.deepEqual(pasDeCote(tom).map(([c]) => c).sort(), ['Fige-a-4h', 'Lu-a-18h05', 'Ouvert-a-21h']);
    assert.deepEqual(await titres(lundi), attendu);
    // Les deux sont datées du jour de jeu du mardi : le retrait, et la version remplacée de chaque texte.
    assert.equal(await retire(73), JOUR(75));
    assert.deepEqual(await versions(), [{ texte: T(65), le: JOUR(75) }, { texte: T(73), le: JOUR(75) }]);
  });

  test('la même correction faite la nuit, le mardi à 2h, compte aussi à partir du mardi : le même Pas de Côté dans un cercle lu à 18h05, un cercle ouvert à 2h30 et un cercle figé par le planificateur à 4h ; Moi la prend tout de suite (Tim ; remarque 5)', async () => {
    // Le cas de Tom, la correction faite le mardi à 2h au lieu du lundi à 20h : elle tombe dans le même jour de jeu,
    // celui du mardi. Le cercle ouvert pour la première fois à 2h30 voit encore la révélation du lundi.
    const lundi = JOUR(74);
    const mardi = JOUR(75);
    await joueurs('Tim', 'Yann', 'Axel', 'Zoe', 'Bob', 'Carl', 'Dan');
    await cercle('Lu-a-18h05', ['Tim', 'Yann', 'Axel']);
    await cercle('Ouvert-a-2h30', ['Tim', 'Zoe', 'Bob']);
    await cercle('Fige-a-4h', ['Tim', 'Carl', 'Dan']);
    await repondre('Tim', 'T01', await arbitrage('T01', 0));
    for (const k of RANGS_S(65)) await repondre('Tim', T(k), await arbitrage(T(k), 0));
    await repondre('Tim', T(73), await arbitrage(T(73), 1));
    for (const x of ['Yann', 'Axel', 'Zoe', 'Bob', 'Carl', 'Dan']) await repondre(x, T(73), await arbitrage(T(73), 0));
    const attendu = [['Fige-a-4h', 'Tim'], ['Lu-a-18h05', 'Tim'], ['Ouvert-a-2h30', 'Tim']].map(([cercle, joueur]) => ({ cercle, joueur, texte: T(73) }));

    assert.deepEqual(pasDeCote(await revelation('Yann', A_PARIS(lundi, 18, 5))), [['Lu-a-18h05', ['Tim']]]);
    await corriger(A_PARIS(mardi, 2), [
      { rang: 73, sorte: 'repondu', changer: (t) => { t.lignes[1] = 'Une ligne vraiment corrigée, la nuit.'; } },
      { rang: 65, sorte: 'etiquette', changer: CROISEE },
    ]);
    assert.deepEqual(await curseurDeMoi('Tim', 'S', A_PARIS(mardi, 2, 30)), curseurAffiche('S', curseurDepuis(9, 0)));
    assert.deepEqual(pasDeCote(await revelation('Zoe', A_PARIS(mardi, 2, 30))), [['Ouvert-a-2h30', ['Tim']]]);
    await planificateur(A_PARIS(mardi, 4, 5));
    assert.deepEqual(await titres(lundi), attendu);
    assert.equal(await retire(73), mardi);
    assert.deepEqual(await versions(), [{ texte: T(65), le: mardi }, { texte: T(73), le: mardi }]);
  });

  test('un retrait fait le samedi à 20h compte à partir du dimanche : la révélation du samedi ne le voit dans aucun cercle, la phrase du dimanche le voit (Raoul, Quentin)', async () => {
    // Le vendredi 8 janvier (rang 85) porte sur la tradition et le changement (T), révélé le samedi 9. Raoul : dix
    // traditions nettes (rangs T de 5 à 77), puis un changement au rang 85 : Le Pas de Côté, révélé le samedi. Quentin :
    // sept traditions (rangs 5 à 53), et une huitième au rang 85 : net, à annoncer le dimanche 10 ; sans le rang 85,
    // W = 7, rien de net. Le samedi à 20h, le rang 85 sort des portraits (permis : un samedi, après 19h).
    const samedi = JOUR(86);
    const dimanche = JOUR(87);
    assert.equal(partiesParis(A_PARIS(samedi, 12)).jourSemaine, 5, 'le rang 86 tombe un samedi');
    await joueurs('Raoul', 'Sam', 'Iris', 'Kevin', 'Lou', 'Olivier', 'Pablo', 'Quentin', 'Ulysse', 'Victor');
    await cercle('Samedi-18h05', ['Raoul', 'Sam', 'Iris']);
    await cercle('Samedi-21h', ['Raoul', 'Kevin', 'Lou']);
    await cercle('Dimanche-4h', ['Raoul', 'Olivier', 'Pablo']);
    await cercle('Dort-Quentin', ['Quentin', 'Ulysse', 'Victor']);
    for (const k of RANGS('T', 5, 77)) await repondre('Raoul', T(k), await arbitrage(T(k), 0));
    await repondre('Raoul', T(85), await arbitrage(T(85), 1));
    for (const x of ['Sam', 'Iris', 'Kevin', 'Lou', 'Olivier', 'Pablo']) await repondre(x, T(85), await arbitrage(T(85), 0));
    for (const k of [...RANGS('T', 5, 53), 85]) await repondre('Quentin', T(k), await arbitrage(T(k), 0));
    await repondre('Quentin', T(86), await arbitrage(T(86), 0));
    const attendu = ['Dimanche-4h', 'Samedi-18h05', 'Samedi-21h'].map((cercle) => ({ cercle, joueur: 'Raoul', texte: T(85) }));

    assert.deepEqual(pasDeCote(await revelation('Sam', A_PARIS(samedi, 18, 5))), [['Samedi-18h05', ['Raoul']]]);
    await corriger(A_PARIS(samedi, 20), [{ rang: 85, sorte: 'repondu', changer: (t) => { t.lignes[2] = 'Une ligne corrigée, le samedi soir.'; } }]);
    assert.deepEqual(pasDeCote(await revelation('Kevin', A_PARIS(samedi, 21))), [['Samedi-21h', ['Raoul']]]);
    await planificateur(A_PARIS(dimanche, 4, 5));
    assert.deepEqual(await titres(samedi), attendu);
    // La phrase du dimanche lit le texte tel qu'il était le dimanche : sorti des portraits. Quentin n'a rien de net.
    assert.equal(phrase(await revelation('Quentin', A_PARIS(dimanche, 18, 5))), typographier('Cette semaine, ton portrait est encore flou. Chaque réponse le précise.'));
    assert.deepEqual(await gardee('Quentin'), [{ jour: dimanche, nettes: 0, avant: 0 }]);
    assert.equal(await retire(85), dimanche);
  });

  test('deux étiquettes corrigées du même texte, le lundi à 10h puis le mardi à 10h : la phrase du dimanche relue ne voit pas la première, Le Pas de Côté du lundi la voit, le rattrapage du mercredi ne voit pas la seconde (Ana, Bruno, Clara)', async () => {
    // Le dimanche 10 janvier (rang 87) porte sur l'État et le privé (EP), sens 0, révélé le lundi 11. R2 et R4 n'ont pas
    // de pôle. K1, importée le lundi à 10h : R2 l'État, R4 le privé. K2, le mardi à 10h : R2 le privé, R4 l'État.
    const dimanche = JOUR(87);
    const lundi = JOUR(88);
    assert.equal(partiesParis(A_PARIS(dimanche, 12)).jourSemaine, 6, 'le rang 87 tombe un dimanche');
    await joueurs('Ana', 'Helene', 'Igor', 'Bruno', 'Eva', 'Felix', 'Clara', 'Gil');
    await cercle('Dort-Ana', ['Ana', 'Helene', 'Igor']);
    await cercle('Lu-lundi', ['Bruno', 'Eva', 'Felix']);
    await cercle('Rattrape', ['Bruno', 'Clara', 'Gil']);
    // Ana : sept États nets (rangs EP 7 à 55), un penchant vers l'État (rang 63), et Favorable · R4 au rang 87, un
    // penchant vers l'État : W = 8, net, annoncé ce dimanche. Sous K1, R4 tire vers le privé, Favorable vers l'État : le
    // rang 87 devient tiraillé, W = 7,5, plus net. Sa révélation du dimanche : elle a répondu au texte du samedi.
    for (const k of RANGS('EP', 7, 55)) await repondre('Ana', T(k), await arbitrage(T(k), 0));
    await repondre('Ana', T(63), await reponse(T(63), (await texte(T(63))).sens === 0 ? 'fav' : 'def', 'aucune'));
    await repondre('Ana', T(87), await reponse(T(87), 'fav', 'r4'));
    await repondre('Ana', T(86), await arbitrage(T(86), 0));
    // Bruno et Clara : dix États nets (rangs EP 7 à 79), puis Défavorable au rang 87, vers le privé. Bruno avec R4 :
    // sans pôle au départ (un penchant), le privé sous K1 (un arbitrage : Le Pas de Côté), l'État sous K2 (tiraillé).
    // Clara avec R2 : sans pôle, puis l'État sous K1 (tiraillé), puis le privé sous K2 (Le Pas de Côté).
    for (const x of ['Bruno', 'Clara']) for (const k of RANGS('EP', 7, 79)) await repondre(x, T(k), await arbitrage(T(k), 0));
    await repondre('Bruno', T(87), await reponse(T(87), 'def', 'r4'));
    await repondre('Clara', T(87), await reponse(T(87), 'def', 'r2'));
    for (const x of ['Eva', 'Felix', 'Gil']) await repondre(x, T(87), await arbitrage(T(87), 0));

    assert.equal(phrase(await revelation('Ana', A_PARIS(dimanche, 18, 5))), NETTE('EP', 0));
    assert.deepEqual(await gardee('Ana'), [{ jour: dimanche, nettes: 64, avant: 0 }]);
    await corriger(A_PARIS(lundi, 10), [{ rang: 87, sorte: 'etiquette', changer: K1 }]);
    // Relue le lundi à 11h, la phrase du dimanche lit le texte du dimanche : la même tension, encore nette.
    assert.equal(phrase(await revelation('Ana', A_PARIS(lundi, 11))), NETTE('EP', 0));
    assert.deepEqual(await gardee('Ana'), [{ jour: dimanche, nettes: 64, avant: 0 }]);
    // Moi la prend tout de suite : l'État et le privé, W = 7,5, plus net.
    assert.deepEqual(await curseurDeMoi('Ana', 'EP', A_PARIS(lundi, 11)), curseurAffiche('EP', curseurDepuis(F(15, 2), 0)));
    // Le Pas de Côté du lundi lit K1 : Bruno, dans le cercle lu à 18h05.
    assert.deepEqual(pasDeCote(await revelation('Eva', A_PARIS(lundi, 18, 5))), [['Lu-lundi', ['Bruno']]]);

    await corriger(A_PARIS(JOUR(89), 10), [{ rang: 87, sorte: 'etiquette', changer: K2 }]);
    // Une ligne par version : celle d'avant K1, remplacée le lundi ; celle de K1, remplacée le mardi.
    assert.deepEqual(await versions(), [{ texte: T(87), le: lundi }, { texte: T(87), le: JOUR(89) }]);
    const t = await enTransaction(base.module('jeu'), {}, (c) => lireTexte(c, T(87)), { lectureSeule: true });
    const poles = (au: string) => t!.ordreRaisons.map((id) => [id, texteAu(t!, au).raisons[t!.ordreRaisons.indexOf(id)]!.pole]).sort();
    assert.deepEqual(poles(dimanche), [['r1', 0], ['r2', 'aucun'], ['r3', 1], ['r4', 'aucun']]);
    assert.deepEqual(poles(lundi), [['r1', 0], ['r2', 0], ['r3', 1], ['r4', 1]]);
    assert.deepEqual(poles(JOUR(89)), [['r1', 0], ['r2', 1], ['r3', 1], ['r4', 0]]);
    // Le mercredi à 4h05, le planificateur rattrape la révélation du lundi dans le cercle que personne n'a ouvert : il
    // lit K1, la version du lundi, pas K2 : Bruno, pas Clara. Dans le cercle lu à 18h05, rien de neuf.
    await planificateur(A_PARIS(JOUR(90), 4, 5));
    assert.deepEqual(await titres(lundi), [{ cercle: 'Lu-lundi', joueur: 'Bruno', texte: T(87) }, { cercle: 'Rattrape', joueur: 'Bruno', texte: T(87) }]);
    // Un import relancé sans changement ne fait rien, et n'ajoute aucune version.
    const avant = await versions();
    const r = await importerLot(base.module('proprietaire'), {
      octets: Buffer.from(JSON.stringify(courant)), confirmations: new Set(), premierJour: P, maintenant: A_PARIS(JOUR(90), 10), enLigne: false,
    });
    assert.equal(r.issue, 'inchange');
    assert.deepEqual(await versions(), avant);
  });

  test('le rattrapage lit la version la plus ancienne : deux étiquettes du texte du samedi, le lundi puis le mardi ; le mercredi à 4h05, la révélation du dimanche d’un cercle jamais ouvert porte Le Pas de Côté (Marc ; constat 3)', async () => {
    // Le samedi 9 janvier (rang 86) porte sur l'indépendance et l'ouverture (SO), sens 0, révélé le dimanche 10. Marc :
    // dix indépendances nettes (rangs SO de 6 à 78), puis Défavorable · R3 au rang 86, un arbitrage vers l'ouverture :
    // Le Pas de Côté, révélé le dimanche. Personne n'ouvre le cercle. L1, le lundi à 10h, et L2, le mardi à 10h,
    // l'ôteraient chacune. Le planificateur rattrape la dernière révélation et les trois d'avant : le mercredi à 4h05,
    // celle du dimanche en est. Il lit le texte du dimanche : la version remplacée le lundi (le lot), pas celle
    // remplacée le mardi (L1).
    const samedi = JOUR(86);
    const dimanche = JOUR(87);
    assert.equal(partiesParis(A_PARIS(samedi, 12)).jourSemaine, 5, 'le rang 86 tombe un samedi');
    assert.equal((await texte(T(86))).sens, 0);
    await joueurs('Marc', 'Nadia', 'Oscar');
    await cercle('Jamais-ouvert', ['Marc', 'Nadia', 'Oscar']);
    for (const k of RANGS('SO', 6, 78)) await repondre('Marc', T(k), await arbitrage(T(k), 0));
    await repondre('Marc', T(86), await reponse(T(86), 'def', 'r3'));
    for (const x of ['Nadia', 'Oscar']) await repondre(x, T(86), await arbitrage(T(86), 0));

    await corriger(A_PARIS(JOUR(88), 10), [{ rang: 86, sorte: 'etiquette', changer: L1 }]);
    await corriger(A_PARIS(JOUR(89), 10), [{ rang: 86, sorte: 'etiquette', changer: L2 }]);
    assert.deepEqual(await versions(), [{ texte: T(86), le: JOUR(88) }, { texte: T(86), le: JOUR(89) }]);
    assert.deepEqual(await titres(dimanche), []);
    await planificateur(A_PARIS(JOUR(90), 4, 5));
    assert.deepEqual(await titres(dimanche), [{ cercle: 'Jamais-ouvert', joueur: 'Marc', texte: T(86) }]);
  });

  test('deux étiquettes corrigées du même texte le même jour de jeu, le lundi à 10h puis à 14h : la première version remplacée reste ; la phrase du dimanche, lue à 14h30, lit le texte d’avant les deux ; Moi lit la seconde (Sophie ; remarque 4)', async () => {
    // Le lundi 4 janvier (rang 81) porte sur la sécurité (S), sens 0, dans la semaine du dimanche 10 (rangs 81 à 87).
    // Sophie : sept sécurités nettes (rangs S de 1 à 49), puis Favorable · R1 au rang 81, un arbitrage vers la sécurité :
    // W = 8, nette, à annoncer le dimanche. Le lundi à 10h, CROISEE : R1 croise, la réponse du rang 81 devient
    // tiraillée ; à 14h, R4 perd son pôle, R1 croise toujours. Les deux comptent à partir du lundi : la version
    // remplacée du lundi est celle d'avant la première. Elle ne lit pas sa révélation du dimanche avant 14h30.
    const dimanche = JOUR(87);
    const lundi = JOUR(88);
    assert.equal(partiesParis(A_PARIS(lundi, 12)).jourSemaine, 0, 'le rang 88 tombe un lundi');
    assert.equal((await texte(T(81))).sens, 0);
    await joueurs('Sophie', 'Ursule', 'Wanda');
    await cercle('Dort-Sophie', ['Sophie', 'Ursule', 'Wanda']);
    for (const k of RANGS_S(49)) await repondre('Sophie', T(k), await arbitrage(T(k), 0));
    await repondre('Sophie', T(81), await reponse(T(81), 'fav', 'r1'));
    await repondre('Sophie', T(86), await arbitrage(T(86), 0));

    await corriger(A_PARIS(lundi, 10), [{ rang: 81, sorte: 'etiquette', changer: CROISEE }]);
    await corriger(A_PARIS(lundi, 14), [{ rang: 81, sorte: 'etiquette', changer: (t) => { t.raisons.find((r: any) => r.id === 'r4').pole = 'aucun'; } }]);
    // Une seule version, celle du lot : la version d'entre les deux n'a été celle d'aucun jour de jeu fini.
    assert.deepEqual(await versions(), [{ texte: T(81), le: lundi }]);
    assert.equal(phrase(await revelation('Sophie', A_PARIS(lundi, 14, 30))), NETTE('S', 0));
    assert.deepEqual(await gardee('Sophie'), [{ jour: dimanche, nettes: 1, avant: 0 }]);
    // Moi lit le texte d'aujourd'hui : la réponse du rang 81 tiraillée, W = 7, plus nette.
    assert.deepEqual(await curseurDeMoi('Sophie', 'S', A_PARIS(lundi, 14, 30)), curseurAffiche('S', curseurDepuis(7, 0)));
  });
});

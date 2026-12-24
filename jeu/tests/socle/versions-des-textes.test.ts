// Les versions d'un texte corrigé, datées par jour de jeu (règle 20, « Quand » ; migration 0014 ; Back-end, 24 décembre
// 2026, second avis sur les corrections du lundi, voie (c), et sa relecture de la règle 20, point 2), sur une base
// d'essai, par de vrais imports et par le vrai serveur HTTP :
// - une correction faite le lundi à 20h (un retrait et une étiquette corrigée) compte à partir du jour de jeu du mardi :
//   Le Pas de Côté de la révélation du lundi est le même dans un cercle lu à 18h05, dans un cercle ouvert pour la
//   première fois à 21h et dans un cercle que le planificateur fige le mardi à 4h, sans la correction ; Moi la prend
//   tout de suite (le piège 1 de Back-end).
// Le décor : un lot inventé, importé tel quel ; le texte de rang k (« T{k+3} ») est celui du jour de jeu P + k ; P est
// un jeudi, et le jour P + k est un dimanche quand k vaut 3 modulo 7. Le rang k porte la tension
// S, EM, SR, P, T, SO, EP, L selon (k − 1) modulo 8, et son sens vaut ⌊(k − 1) / 8⌋ modulo 2 (outils/lot-invente.ts).
// Textes, joueurs et réponses sont inventés (lot inventé, jamais le vrai lot).

import assert from 'node:assert/strict';
import { after, before, describe, test } from 'node:test';
import { enTransaction } from '../../src/base/connexion.ts';
import type { EtapeRevelation, FichierTextes, Revelation } from '../../src/contrat.ts';
import { curseurDepuis } from '../../src/regles/portrait.ts';
import { empreinteDuTexte } from '../../src/serveur/controles-textes.ts';
import { b64url, chiffrerReponse } from '../../src/serveur/crypto.ts';
import { ajouterJours, instantParis, partiesParis } from '../../src/serveur/horloge.ts';
import { creerJournal } from '../../src/serveur/journal.ts';
import { curseurAffiche } from '../../src/serveur/routes/entree.ts';
import { figerLesPasDeCoteEnAttente } from '../../src/serveur/routes/revelation.ts';
import { ouvrirSession } from '../../src/serveur/sessions.ts';
import { importerLot, lireTexte, type TexteGarde } from '../../src/serveur/textes.ts';
import { lotInvente } from '../../outils/lot-invente.ts';
import { baseDeTest, CLE_REPONSES_TEST, nouveauJoueur, type BaseDeTest, type Joueur } from './aides.ts';
import { serveurDeTest, type ServeurDeTest } from './aides-serveur.ts';

const P = '2026-10-15'; // un jeudi
const JOUR = (k: number) => ajouterJours(P, k);
const T = (rang: number) => `T${String(rang + 3).padStart(2, '0')}`;
const A_PARIS = (jour: string, h: number, m = 0) => instantParis(jour, h, m);
/** Les rangs de la tension S (k − 1 ≡ 0 modulo 8), jusqu'au rang donné. */
const RANGS_S = (jusqua: number) => Array.from({ length: jusqua }, (_x, i) => i + 1).filter((k) => (k - 1) % 8 === 0);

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
    return s.demande('GET', chemin, { jeton });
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
    pools: { jeu: base.module('jeu'), menage: base.module('menage') }, cle: CLE_REPONSES_TEST, journal: creerJournal(() => {}), maintenant: quand,
  });

  /** Importe le lot courant avec ces corrections, à l'instant donné ; le lot importé devient le lot courant. */
  const corriger = async (maintenant: Date, corrections: readonly Correction[]) => {
    const lot = structuredClone(courant) as any;
    for (const k of corrections) {
      const t = lot.textes.find((x: any) => x.id === T(k.rang));
      k.changer(t);
      t.erratum = { date: partiesParis(maintenant).dateISO, sorte: k.sorte, texte: `Une correction inventée du rang ${k.rang}.` };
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
  /** Un cercle, ses membres arrivés bien avant (le 5 octobre). */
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

  before(async () => {
    base = await baseDeTest('roles');
    courant = lotInvente({ jours: 93, premierJour: P });
    const r = await importerLot(base.module('proprietaire'), {
      octets: Buffer.from(JSON.stringify(courant)), confirmations: new Set(), premierJour: P, maintenant: new Date('2026-10-01T08:00:00Z'), enLigne: false,
    });
    assert.equal(r.issue, 'importe');
    await base.module('proprietaire').query('INSERT INTO carte_accord (version, empreinte, nouvel_accord) VALUES (1, $1, true)', ['c'.repeat(64)]);
    s = await serveurDeTest(base, A_PARIS(JOUR(1), 8), { CLE_REPONSES: b64url(CLE_REPONSES_TEST) });
  });
  after(async () => {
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
});

// La raison écrite, lot 3 : le brouillon de la base (src/base/brouillons/0023-raison-ecrite.sql et raison-ecrite.ts),
// joué explicitement après les migrations en service, dans les deux modes (plan, 5.1 ; D-153, D-154, D-157).
// - écrire : une raison écrite naît avec sa réponse du jour, les règles acceptées et à jour, sans point de sauvegarde ;
//   la trace d'un an s'écrit dans la même transaction pour une vraie personne membre d'au moins un vrai cercle ; sans
//   ligne (en retard, seulement des cercles de démonstration, aucun cercle), la phrase n'est jamais montrée à un proche,
//   même rejoint ensuite, même entré de force dans le cercle de démonstration (D-167) ; un refus est fixe ;
// - lire : l'auteur toujours, un proche de 18h le jour du texte à 18h deux jours plus tard, jamais en retard, jamais
//   masqué ni caché ; la trace, aucun module du jeu ;
// - Signaler et « Effacer ma phrase » : la phrase effacée sans lecture, le retrait lu par l'auteur seul, une ligne au
//   journal ; trois retraits sur signalement en 90 jours font 30 jours sans écrire, aux bornes exactes, en un seul
//   exemplaire même simultanés (la clé tenue depuis une autre connexion) ; l'auteur effacé pendant un signalement ;
// - « Tout effacer », le ménage, les droits exacts, la carte des données ;
// - une vraie sauvegarde et une vraie restauration (pg_dump, pg_restore) : le journal des retraits et les choix de
//   blocage, lus avant, rejoués après, et la vérification qui les compte ; un joueur né ou effacé depuis la copie, une
//   phrase écrite depuis ;
// - le journal de PostgreSQL ne garde aucun chiffré de phrase (si on lui donne son chemin).

import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, describe, test } from 'node:test';
import type pg from 'pg';
import {
  avecLaRaisonEcrite, CARTE_DE_LA_RAISON_ECRITE, droitsDeLaRaisonEcrite, lireLeJournalDesRetraits, lireLesChoixEcrits,
  passerLeMenageDeLaRaisonEcrite, rejouerLesChoixEcrits, rejouerLesRetraits, restesDansLaRaisonEcrite, RETRAITS_PAR_DEFAUT,
  verifierLesChoixEcritsRejoues, verifierLesRetraits, type ChoixEcrits, type JournalDesRetraits, type ReglagesDesRetraits,
} from '../../src/base/brouillons/raison-ecrite.ts';
import { CARTE, colonnesReelles } from '../../src/base/carte.ts';
import { enTransaction, MODULES, nomRole } from '../../src/base/connexion.ts';
import { effacerJoueurs, restesDuJoueur, toutEffacer } from '../../src/base/effacement.ts';
import { DROITS } from '../../src/base/roles.ts';
import type { ModeRoles } from '../../src/serveur/config.ts';
import { instantParis } from '../../src/serveur/horloge.ts';
import { accepter, baseAvecLeBrouillon, brouillonDeLaRaisonEcrite, chiffrerLaPhrase, CHIFFRES_ENVOYES, issue, repondreEtEcrire, uneManche } from './aides-raison-ecrite.ts';
import {
  commeJoueur, contenuPublic, creerCercle, empreinteDe, entrer, inviter, nouveauJoueur, type BaseDeTest, type Cercle, type Joueur,
} from './aides.ts';

const A_PARIS = (jour: string, h: number, m = 0, s = 0) => new Date(instantParis(jour, h, m).getTime() + s * 1000);
const J = {
  lundi: '2026-10-19', mardi: '2026-10-20', mercredi: '2026-10-21', jeudi: '2026-10-22', vendredi: '2026-10-23',
  apres: '2026-11-21', lendemain: '2026-11-22',
};
/** Le traceur : la phrase de chaque test, à chercher partout où elle ne doit pas être. */
const PHRASE = 'Je pense au traceur Quillon-Ecrite-7 des dimanches';
const UN_JOUR: ReglagesDesRetraits = { seuil: 1, fenetreJours: 1, suspensionJours: 2 };
/** Un mot tiré au hasard à chaque passe : une requête en échec le porte, et le test du journal l'exige (ce journal-ci,
 *  pas celui d'une passe précédente). */
const MOT_DU_JOURNAL = `temoin_${randomBytes(8).toString('hex')}`;

type Ctx = { base: BaseDeTest; noms: Map<string, string> };

function ecrire(x: Ctx, j: Joueur, texte: string, instant: Date, o: Parameters<typeof repondreEtEcrire>[4] = {}) {
  return commeJoueur(x.base, j.id, (c) => repondreEtEcrire(c, j, texte, PHRASE, o), undefined, instant);
}
async function signaler(x: Ctx, j: Joueur, carte: string | undefined, instant: Date, r: ReglagesDesRetraits = RETRAITS_PAR_DEFAUT): Promise<string> {
  return commeJoueur(x.base, j.id, async (c) => (await c.query<{ r: string }>('SELECT cloison_retirer_ecrite($1, $2, $3, $4) AS r',
    [carte, r.seuil, r.fenetreJours, r.suspensionJours])).rows[0]?.r ?? 'rien', undefined, instant);
}
async function effacerMaPhrase(x: Ctx, j: Joueur, texte: string, instant: Date): Promise<string> {
  return commeJoueur(x.base, j.id, async (c) => (await c.query<{ r: string }>('SELECT cloison_effacer_ma_phrase($1) AS r',
    [texte])).rows[0]?.r ?? 'rien', undefined, instant);
}
/** La clé « ecrite: » d'un auteur, tenue depuis une autre connexion : les appels qui la prennent attendent. */
async function tenirLaCle(x: Ctx, auteur: Joueur): Promise<pg.PoolClient> {
  const c = await x.base.admin.connect();
  await c.query('BEGIN');
  await c.query("SELECT pg_advisory_xact_lock(hashtextextended('ecrite:' || $1::text, 0))", [auteur.id]);
  return c;
}
async function lacher(c: pg.PoolClient): Promise<void> {
  await c.query('COMMIT');
  c.release();
}
/** Le numéro de session d'une connexion : celle qui tient un verrou. */
async function session(c: pg.ClientBase): Promise<number> {
  return (await c.query<{ p: number }>('SELECT pg_backend_pid() AS p')).rows[0]?.p ?? 0;
}
/** Attend que `n` appels de `fonction`, dans cette base, attendent un verrou tenu par la session `tenue`, cinq secondes
 *  au plus. Une autre suite sur le même serveur n'y entre pas : ni sa base, ni ses verrous. */
async function enAttente(x: Ctx, n: number, fonction: string, tenue: number): Promise<void> {
  for (let i = 0; i < 100; i += 1) {
    const r = await x.base.admin.query<{ n: number }>(`SELECT count(*)::int AS n FROM pg_stat_activity
      WHERE datname = current_database() AND wait_event_type = 'Lock' AND $1 = ANY (pg_blocking_pids(pid)) AND query LIKE $2`,
    [tenue, `%${fonction}%`]);
    if ((r.rows[0]?.n ?? 0) >= n) return;
    await new Promise((fin) => setTimeout(fin, 50));
  }
  assert.fail(`${n} appels de ${fonction} devaient attendre la clé`);
}
/** Les phrases que le joueur lit à cet instant, « auteur:texte ». */
async function phrasesLues(x: Ctx, j: Joueur, instant: Date, table = 'raison_ecrite_texte'): Promise<string[]> {
  const r = await commeJoueur(x.base, j.id, (c) => c.query<{ j: string; t: string }>(`SELECT joueur_id AS j, texte_id AS t FROM ${table}`),
    undefined, instant);
  return r.rows.map((l) => `${x.noms.get(l.j) ?? '?'}:${l.t}`).sort();
}
async function compter(x: Ctx, sql: string, v: unknown[] = []): Promise<number> {
  return (await x.base.admin.query(sql, v)).rowCount ?? 0;
}
/** Le refus d'une écriture : son code, et rien d'identifiant dans ce qu'il dit. */
async function refus(x: Ctx, p: Promise<unknown>, temoins: readonly string[]): Promise<string> {
  try {
    await p;
    return 'accepte';
  } catch (e) {
    const err = e as pg.DatabaseError;
    const dit = JSON.stringify({ m: err.message, d: err.detail, h: err.hint, w: err.where });
    for (const t of [PHRASE, ...temoins]) assert.ok(!dit.includes(t), `le refus ${err.code} recopie une valeur`);
    for (const c of CHIFFRES_ENVOYES) assert.ok(!dit.includes(c.toString('hex').slice(100, 164)), `le refus ${err.code} recopie un chiffré`);
    return err.code ?? 'sans code';
  }
}

async function nouveauxTextes(base: BaseDeTest): Promise<void> {
  for (const [id, jour] of [['T07', J.jeudi], ['T08', J.apres], ['T09', J.lendemain]] as const) {
    await base.admin.query(`INSERT INTO texte (id, role, tension, sens, contenu, empreinte)
      SELECT $1, role, tension, sens, contenu, $2 FROM texte WHERE id = 'T06'`, [id, empreinteDe(id)]);
    await base.admin.query('INSERT INTO calendrier (jour, texte_id) VALUES ($1, $2)', [jour, id]);
  }
}

for (const mode of ['roles', 'repli'] as ModeRoles[]) {
  describe(`La raison écrite, le brouillon de la base, mode « ${mode} »`, () => {
    const x = { noms: new Map<string, string>() } as Ctx;
    let marie: Joueur; let paul: Joueur; let hugo: Joueur; let lea: Joueur; let ines: Joueur; let noe: Joueur;
    let a: Cercle; let b: Cercle;
    const refuse = mode === 'roles' ? '42501' : 0;

    before(async () => {
      x.base = await baseAvecLeBrouillon(mode);
      await assert.rejects(x.base.admin.query(`SELECT 1 FROM ${MOT_DU_JOURNAL}`), 'le témoin de cette passe, dans le journal');
      await contenuPublic(x.base);
      await nouveauxTextes(x.base);
      [marie, paul, hugo, lea, ines, noe] = [
        await nouveauJoueur(x.base, 'Marie-E3', 'M'), await nouveauJoueur(x.base, 'Paul-E3', 'P'), await nouveauJoueur(x.base, 'Hugo-E3', 'H'),
        await nouveauJoueur(x.base, 'Lea-E3', 'L'), await nouveauJoueur(x.base, 'Ines-E3', 'I'), await nouveauJoueur(x.base, 'Noe-E3', 'N'),
      ];
      for (const j of [marie, paul, hugo, lea, ines, noe]) x.noms.set(j.id, j.pseudo.split('-')[0] ?? '?');
      a = await creerCercle(x.base, marie, 'Famille-E3');
      await entrer(x.base, a, await inviter(x.base, a, marie), paul);
      await entrer(x.base, a, await inviter(x.base, a, marie), hugo);
      b = await creerCercle(x.base, lea, 'Amis-E3');
      await entrer(x.base, b, await inviter(x.base, b, lea), hugo);
      await entrer(x.base, b, await inviter(x.base, b, lea), ines);
    });
    after(async () => { await x.base?.fin(); });

    test('les règles d’écriture : rangées par le propriétaire seul ; acceptées par le joueur lui-même, datées du jour', async () => {
      const ranger = (p: pg.Pool) => issue(enTransaction(p, {}, (c) => c.query('INSERT INTO regles_ecrite (version, empreinte) VALUES (1, $1)',
        [empreinteDe('regles-v1')])));
      assert.equal(await ranger(x.base.module('jeu')), '42501');
      assert.equal(await ranger(x.base.module('proprietaire')), 1);
      const lundi = A_PARIS(J.lundi, 10);
      for (const j of [hugo, marie, lea, ines]) await accepter(x.base, j, 1, lundi);
      const dater = (qui: Joueur, pour: Joueur, jour: string) => issue(commeJoueur(x.base, qui.id, (c) => c.query(
        'INSERT INTO regles_ecrite_acceptee (joueur_id, version, acceptee_le) VALUES ($1, 1, $2)', [pour.id, jour]), undefined, lundi));
      assert.equal(await dater(paul, paul, '2026-10-01'), '42501', 'une acceptation antidatée');
      assert.equal(await dater(marie, paul, J.lundi), '42501', 'au nom d’un autre');
      assert.equal(await compter(x, 'SELECT 1 FROM regles_ecrite_acceptee'), 4);
    });

    test('écrire : la phrase, la marque et la trace, avec la réponse du jour ; sinon un refus fixe, sans valeur, et rien d’écrit', async () => {
      const lundi = A_PARIS(J.lundi, 10);
      await ecrire(x, hugo, 'T04', lundi);
      assert.equal(await compter(x, 'SELECT 1 FROM raison_ecrite_texte WHERE joueur_id = $1', [hugo.id]), 1);
      assert.equal(await compter(x, 'SELECT 1 FROM trace_ecrite'), 1);
      const temoins = [hugo.id, paul.id, marie.id];
      // Après coup, sur une réponse déjà là : refusé (règle 7).
      assert.equal(await refus(x, commeJoueur(x.base, hugo.id, (c) => c.query('SELECT cloison_ecrire_raison($1, 1::smallint, $2, gen_random_uuid(), $3)',
        ['T04', chiffrerLaPhrase(hugo.id, 'T04', PHRASE), Buffer.alloc(69)]), undefined, lundi), temoins), 'EL063');
      // Sans avoir accepté les règles, ou une autre version : refusé, et la réponse ne s'écrit pas non plus.
      assert.equal(await refus(x, ecrire(x, paul, 'T04', lundi), temoins), 'EL064');
      assert.equal(await refus(x, ecrire(x, marie, 'T04', lundi, { version: 2 }), temoins), 'EL064');
      assert.equal(await compter(x, 'SELECT 1 FROM reponse WHERE joueur_id = ANY ($1::uuid[]) AND texte_id = $2', [[paul.id, marie.id], 'T04']), 0);
      // À un texte d'entrée.
      assert.equal(await refus(x, commeJoueur(x.base, marie.id, async (c) => {
        await c.query(`INSERT INTO reponse (joueur_id, texte_id, moment, chiffre, consentement_id) VALUES ($1, 'T01', 'entree', $2, $3)`,
          [marie.id, Buffer.alloc(31), marie.consentement]);
        await c.query('SELECT cloison_ecrire_raison($1, 1::smallint, $2, gen_random_uuid(), $3)', ['T01', chiffrerLaPhrase(marie.id, 'T01', PHRASE), Buffer.alloc(69)]);
      }, undefined, lundi), temoins), 'EL062');
      // Un chiffré d'une autre longueur, une trace absente.
      assert.equal(await refus(x, commeJoueur(x.base, marie.id, async (c) => {
        await c.query(`INSERT INTO reponse (joueur_id, texte_id, moment, chiffre, consentement_id) VALUES ($1, 'T04', 'jour', $2, $3)`,
          [marie.id, Buffer.alloc(31), marie.consentement]);
        await c.query('SELECT cloison_ecrire_raison($1, 1::smallint, $2, gen_random_uuid(), $3)', ['T04', Buffer.alloc(350), Buffer.alloc(69)]);
      }, undefined, lundi), temoins), 'EL070');
      assert.equal(await refus(x, ecrire(x, marie, 'T04', lundi, { trace: null }), temoins), 'EL069');
      // Directement dans les tables : personne (en mode « repli », les déclencheurs refusent avant la règle, et avant
      // toute lecture : le refus ne dit pas si le joueur a répondu ; revue 4, D3).
      for (const [sql, v, repli] of [
        ["INSERT INTO raison_ecrite (joueur_id, texte_id, regles_version) VALUES ($1, 'T05', 1)", [hugo.id], 'EL068'],
        ["INSERT INTO raison_ecrite_texte (joueur_id, texte_id, chiffre) VALUES ($1, 'T04', $2)", [hugo.id, Buffer.alloc(351)], 'EL068'],
        ["INSERT INTO raison_ecrite_texte (joueur_id, texte_id, chiffre) VALUES ($1, 'T04', $2)", [marie.id, Buffer.alloc(351)], 'EL068'],
        ['INSERT INTO trace_ecrite (numero, jour, chiffre) VALUES (gen_random_uuid(), $1, $2)', [J.lundi, Buffer.alloc(69)], '42501'],
      ] as const) {
        assert.equal(await refus(x, commeJoueur(x.base, hugo.id, (c) => c.query(sql, [...v]), undefined, lundi), temoins),
          mode === 'roles' ? '42501' : repli, sql);
      }
      // En retard (18h00 à 18h10) : la phrase est gardée pour son auteur, sans trace ni marque (personne ne la lira ; sa
      // réponse compte comme une réponse sans phrase, D-169 point 2).
      await accepter(x.base, paul, 1, lundi);
      await ecrire(x, paul, 'T04', A_PARIS(J.lundi, 18, 5), { enRetard: true });
      await ecrire(x, marie, 'T04', A_PARIS(J.lundi, 11));
      assert.equal(await compter(x, 'SELECT 1 FROM raison_ecrite_texte'), 3);
      assert.equal(await compter(x, 'SELECT 1 FROM trace_ecrite'), 2, 'une trace par phrase montrée, aucune pour la réponse en retard');
      assert.equal(await compter(x, "SELECT 1 FROM raison_ecrite_texte WHERE joueur_id = $1 AND jamais_montree", [paul.id]), 1);
      assert.equal(await compter(x, 'SELECT 1 FROM raison_ecrite WHERE joueur_id = $1', [paul.id]), 0, 'la réponse en retard : pas de marque');
      assert.equal(await compter(x, 'SELECT 1 FROM raison_ecrite'), 2);
    });

    test('sans point de sauvegarde : une réponse ou une phrase écrite dans un SAVEPOINT est refusée, avec son propre message', async () => {
      const lundi = A_PARIS(J.lundi, 12);
      const reponse = (c: pg.ClientBase) => c.query(`INSERT INTO reponse (joueur_id, texte_id, moment, chiffre, consentement_id)
        VALUES ($1, 'T05', 'jour', $2, $3)`, [paul.id, Buffer.alloc(31), paul.consentement]);
      const phrase = (c: pg.ClientBase) => c.query('SELECT cloison_ecrire_raison($1, 1::smallint, $2, gen_random_uuid(), $3)',
        ['T05', chiffrerLaPhrase(paul.id, 'T05', PHRASE), Buffer.alloc(69)]);
      assert.equal(await refus(x, commeJoueur(x.base, paul.id, async (c) => {
        await c.query('SAVEPOINT s'); await reponse(c); await c.query('RELEASE SAVEPOINT s'); await phrase(c);
      }, undefined, lundi), [paul.id]), 'EL071', 'la réponse dans un point de sauvegarde');
      assert.equal(await refus(x, commeJoueur(x.base, paul.id, async (c) => {
        await reponse(c); await c.query('SAVEPOINT s'); await phrase(c);
      }, undefined, lundi), [paul.id]), 'EL071', 'la phrase dans un point de sauvegarde');
      assert.equal(await compter(x, "SELECT 1 FROM reponse WHERE joueur_id = $1 AND texte_id = 'T05'", [paul.id]), 0);
    });

    test('lire : l’auteur toujours ; un proche de 18h le jour du texte à 18h deux jours plus tard ; jamais en retard ; jamais hors du cercle', async () => {
      assert.deepEqual(await phrasesLues(x, marie, A_PARIS(J.lundi, 17, 59, 59)), ['Marie:T04']);
      assert.deepEqual(await phrasesLues(x, marie, A_PARIS(J.lundi, 18)), ['Hugo:T04', 'Marie:T04'], 'pas Paul : sa réponse était en retard');
      assert.deepEqual(await phrasesLues(x, marie, A_PARIS(J.mercredi, 17, 59, 59)), ['Hugo:T04', 'Marie:T04']);
      assert.deepEqual(await phrasesLues(x, marie, A_PARIS(J.mercredi, 18)), ['Marie:T04']);
      assert.deepEqual(await phrasesLues(x, paul, A_PARIS(J.vendredi, 10)), ['Paul:T04'], 'l’auteur, toujours');
      assert.deepEqual(await phrasesLues(x, lea, A_PARIS(J.mardi, 10)), ['Hugo:T04'], 'Léa, d’un autre cercle de Hugo ; pas Marie');
      assert.deepEqual(await phrasesLues(x, noe, A_PARIS(J.mardi, 10)), [], 'sans cercle commun, rien');
      // La marque : comme la réponse, dès la fermeture du texte ; la phrase en retard de Paul n'en a pas (D-169 point 2).
      assert.deepEqual(await phrasesLues(x, marie, A_PARIS(J.lundi, 17), 'raison_ecrite'), ['Marie:T04']);
      assert.deepEqual(await phrasesLues(x, marie, A_PARIS(J.lundi, 18), 'raison_ecrite'), ['Hugo:T04', 'Marie:T04']);
      assert.deepEqual(await phrasesLues(x, paul, A_PARIS(J.lundi, 18), 'raison_ecrite'), ['Hugo:T04', 'Marie:T04']);
      // Les autres modules : rien.
      for (const m of ['comptes', 'envoi', 'mesures'] as const) {
        for (const t of ['raison_ecrite', 'raison_ecrite_texte', 'trace_ecrite', 'retrait_ecrite', 'ecrite_masquee']) {
          assert.equal(await issue(enTransaction(x.base.module(m), {}, (c) => c.query(`SELECT * FROM ${t}`))), refuse, `${m}, ${t}`);
        }
      }
      // La trace : aucun module du jeu ne la lit ; le propriétaire seul.
      assert.equal(await issue(commeJoueur(x.base, hugo.id, (c) => c.query('SELECT * FROM trace_ecrite'))), refuse);
      assert.equal(await issue(enTransaction(x.base.module('menage'), {}, (c) => c.query('SELECT * FROM trace_ecrite'))), refuse);
      assert.equal(await issue(x.base.module('proprietaire').query('SELECT * FROM trace_ecrite')), 2);
      // Le ménage compte les phrases, sans en lire le chiffré (en mode « repli », la règle seule : il voit les lignes).
      assert.equal(await issue(enTransaction(x.base.module('menage'), {}, (c) => c.query('SELECT joueur_id FROM raison_ecrite_texte'))), 3);
      if (mode === 'roles') {
        assert.equal(await issue(enTransaction(x.base.module('menage'), {}, (c) => c.query('SELECT chiffre FROM raison_ecrite_texte'))), '42501');
      }
    });

    test('masquer, couper l’affichage : la base ne montre plus la phrase ; l’auteur ne voit pas le masque ; on ne masque qu’un proche', async () => {
      const mardi = A_PARIS(J.mardi, 10);
      const masquer = (qui: Joueur, auteur: Joueur) => refus(x, commeJoueur(x.base, qui.id, (c) => c.query(
        'INSERT INTO ecrite_masquee (joueur_id, auteur_id) VALUES ($1, $2)', [qui.id, auteur.id])), [qui.id, auteur.id]);
      assert.equal(await masquer(marie, hugo), 'accepte');
      assert.deepEqual(await phrasesLues(x, marie, mardi), ['Marie:T04']);
      assert.equal(await issue(commeJoueur(x.base, hugo.id, (c) => c.query('SELECT * FROM ecrite_masquee'))), 0);
      assert.equal(await masquer(marie, lea), '42501', 'Léa n’est pas une proche de Marie');
      assert.equal(await masquer(marie, marie), '42501', 'soi-même');
      await commeJoueur(x.base, marie.id, (c) => c.query('DELETE FROM ecrite_masquee WHERE auteur_id = $1', [hugo.id]));
      assert.deepEqual(await phrasesLues(x, marie, mardi), ['Hugo:T04', 'Marie:T04']);
      await commeJoueur(x.base, marie.id, (c) => c.query('INSERT INTO ecrites_cachees (joueur_id) VALUES ($1)', [marie.id]));
      assert.deepEqual(await phrasesLues(x, marie, mardi), ['Marie:T04'], 'l’affichage coupé : ses phrases à elle seulement');
      await commeJoueur(x.base, marie.id, (c) => c.query('DELETE FROM ecrites_cachees'));
      assert.deepEqual(await phrasesLues(x, marie, mardi), ['Hugo:T04', 'Marie:T04']);
    });

    let cartes: { marieMardi: Map<string, string>; paulMardi: Map<string, string>; leaMardi: Map<string, string> };
    test('Signaler : seul le devineur de la carte, dans la fenêtre ; la phrase effacée, la marque datée, une ligne au journal ; deux à la fois, un seul retrait', async () => {
      cartes = {
        marieMardi: await uneManche(x.base, a, marie, J.mardi, 'T04', [hugo, paul]),
        paulMardi: await uneManche(x.base, a, paul, J.mardi, 'T04', [hugo, marie]),
        leaMardi: await uneManche(x.base, b, lea, J.mardi, 'T04', [hugo]),
      };
      const mardi = A_PARIS(J.mardi, 10);
      const carteHugo = cartes.marieMardi.get(hugo.id);
      assert.equal(await signaler(x, paul, carteHugo, mardi), 'introuvable', 'la carte d’un autre devineur');
      assert.equal(await signaler(x, lea, carteHugo, mardi), 'introuvable', 'hors du cercle');
      assert.equal(await signaler(x, hugo, carteHugo, mardi), 'introuvable', 'l’auteur');
      assert.equal(await signaler(x, marie, cartes.marieMardi.get(paul.id), mardi), 'introuvable', 'la réponse en retard de Paul');
      assert.equal(await signaler(x, paul, cartes.paulMardi.get(marie.id), A_PARIS(J.lundi, 17)), 'introuvable', 'avant 18h le jour du texte');
      assert.equal(await signaler(x, paul, cartes.paulMardi.get(marie.id), A_PARIS(J.mercredi, 18)), 'introuvable', 'après 18h deux jours plus tard');
      await commeJoueur(x.base, marie.id, (c) => c.query('INSERT INTO ecrite_masquee (joueur_id, auteur_id) VALUES ($1, $2)', [marie.id, hugo.id]));
      assert.equal(await signaler(x, marie, carteHugo, mardi), 'introuvable', 'masqué : elle ne la voit pas');
      await commeJoueur(x.base, marie.id, (c) => c.query('DELETE FROM ecrite_masquee'));
      assert.equal(await refus(x, signaler(x, marie, carteHugo, mardi, { ...RETRAITS_PAR_DEFAUT, seuil: 0 }), [hugo.id]), 'EL067');
      // Marie et Paul signalent la phrase de Hugo au même moment : les deux attendent la clé, puis un seul retrait.
      const cle = await tenirLaCle(x, hugo);
      const deux = Promise.all([signaler(x, marie, carteHugo, mardi), signaler(x, paul, cartes.paulMardi.get(hugo.id), mardi)]);
      await enAttente(x, 2, 'cloison_retirer_ecrite', await session(cle));
      await lacher(cle);
      assert.deepEqual((await deux).sort(), ['deja_retiree', 'retiree']);
      assert.equal(await signaler(x, lea, cartes.leaMardi.get(hugo.id), mardi), 'deja_retiree', 'la même confirmation, d’un autre cercle');
      assert.equal(await compter(x, 'SELECT 1 FROM raison_ecrite_texte WHERE joueur_id = $1', [hugo.id]), 0);
      assert.deepEqual((await x.base.admin.query(`SELECT retiree_le::text AS le, retiree_par AS par, retrait_vu AS vu FROM raison_ecrite_retiree
        WHERE joueur_id = $1`, [hugo.id])).rows.map((l: object) => ({ ...l })), [{ le: J.mardi, par: 'lecteur', vu: false }]);
      // Un proche voit la marque, intacte ; jamais le retrait, ni qui l'a fait ; il ne change rien.
      assert.deepEqual((await commeJoueur(x.base, marie.id, (c) => c.query('SELECT effacee_avant_revelation AS e FROM raison_ecrite WHERE joueur_id = $1',
        [hugo.id]), undefined, mardi)).rows.map((l: object) => ({ ...l })), [{ e: false }]);
      assert.equal(await issue(commeJoueur(x.base, marie.id, (c) => c.query('SELECT * FROM raison_ecrite_retiree WHERE joueur_id = $1', [hugo.id]))), 0);
      for (const qui of [marie, hugo]) {
        assert.equal(await issue(commeJoueur(x.base, qui.id, (c) => c.query('UPDATE raison_ecrite SET effacee_avant_revelation = true WHERE joueur_id = $1',
          [hugo.id]))), refuse, `${qui.pseudo} ne change pas la marque`);
      }
      assert.deepEqual((await x.base.admin.query(`SELECT joueur_id AS j, texte_id AS t, retiree_le::text AS le, suspension_le AS s, retiree_par AS par
        FROM retrait_ecrite`)).rows.map((l: object) => ({ ...l })), [{ j: hugo.id, t: 'T04', le: J.mardi, s: null, par: 'lecteur' }]);
      assert.equal(await compter(x, 'SELECT 1 FROM trace_ecrite'), 2, 'la trace reste');
      assert.deepEqual(await phrasesLues(x, lea, mardi), []);
      // L'auteur : il voit le retrait et en marque l'annonce vue, une fois ; rien d'autre ne change.
      assert.equal(await issue(commeJoueur(x.base, hugo.id, (c) => c.query('SELECT * FROM raison_ecrite_retiree'))), 1);
      const maj = (sql: string) => refus(x, commeJoueur(x.base, hugo.id, (c) => c.query(sql, [hugo.id])), [hugo.id]);
      assert.equal(await maj('UPDATE raison_ecrite_retiree SET retrait_vu = true WHERE joueur_id = $1'), 'accepte');
      assert.equal(await maj('UPDATE raison_ecrite_retiree SET retrait_vu = false WHERE joueur_id = $1'), 'EL061');
      assert.equal(await maj('UPDATE raison_ecrite_retiree SET retiree_le = NULL WHERE joueur_id = $1'), mode === 'roles' ? '42501' : 'EL061');
      assert.equal(await maj("UPDATE raison_ecrite_retiree SET retiree_par = 'auteur_apres_revelation' WHERE joueur_id = $1"),
        mode === 'roles' ? '42501' : 'EL061');
      assert.equal(await refus(x, commeJoueur(x.base, hugo.id, (c) => c.query('SELECT cloison_ecrire_raison($1, 1::smallint, $2, gen_random_uuid(), $3)',
        ['T04', chiffrerLaPhrase(hugo.id, 'T04', PHRASE), Buffer.alloc(69)]), undefined, mardi), [hugo.id]), 'EL063', 'la phrase ne revient pas');
      // Les réglages passent : un retrait suffit, pour deux jours.
      assert.equal(await signaler(x, paul, cartes.paulMardi.get(marie.id), A_PARIS(J.mardi, 12), UN_JOUR), 'retiree');
      assert.deepEqual((await x.base.admin.query('SELECT jusqu_au::text AS j FROM ecriture_suspendue WHERE joueur_id = $1', [marie.id])).rows
        .map((l: object) => ({ ...l })), [{ j: J.jeudi }]);
    });

    test('trois retraits sur trois textes, de deux cercles : trente jours sans écrire, que le cercle ne voit pas ; le compte repart de zéro', async () => {
      await ecrire(x, hugo, 'T05', A_PARIS(J.mardi, 10));
      await ecrire(x, hugo, 'T06', A_PARIS(J.mercredi, 10));
      const leaMercredi = await uneManche(x.base, b, lea, J.mercredi, 'T05', [hugo]);
      assert.equal(await signaler(x, lea, leaMercredi.get(hugo.id), A_PARIS(J.mercredi, 19)), 'retiree');
      assert.equal(await compter(x, 'SELECT 1 FROM ecriture_suspendue WHERE joueur_id = $1', [hugo.id]), 0, 'deux retraits');
      const marieJeudi = await uneManche(x.base, a, marie, J.jeudi, 'T06', [hugo]);
      assert.equal(await signaler(x, marie, marieJeudi.get(hugo.id), A_PARIS(J.jeudi, 10)), 'retiree');
      assert.deepEqual((await x.base.admin.query('SELECT jusqu_au::text AS j FROM ecriture_suspendue WHERE joueur_id = $1', [hugo.id])).rows
        .map((l: object) => ({ ...l })), [{ j: '2026-11-21' }]);
      assert.equal(await compter(x, 'SELECT 1 FROM retrait_ecrite WHERE joueur_id = $1 AND suspension_le = $2', [hugo.id, J.jeudi]), 3);
      // Vue par lui seul.
      for (const [j, n] of [[hugo, 1], [marie, 1], [lea, 0]] as const) {
        assert.equal(await issue(commeJoueur(x.base, j.id, (c) => c.query('SELECT * FROM ecriture_suspendue'))), n, j.pseudo);
      }
      assert.equal(await issue(commeJoueur(x.base, marie.id, (c) => c.query('SELECT * FROM ecriture_suspendue WHERE joueur_id = $1', [hugo.id]))), 0);
      // Suspendu, il n'écrit pas ; la réponse elle-même ne s'écrit pas avec (le programme la renvoie sans phrase).
      assert.equal(await refus(x, ecrire(x, hugo, 'T07', A_PARIS(J.jeudi, 11)), [hugo.id]), 'EL065');
      // Trente jours : du 22 octobre au 20 novembre. Refusé le 20 à 23h59, accepté le 21 à minuit ; un nouveau
      // retrait compte un, pas quatre.
      assert.equal(await refus(x, ecrire(x, hugo, 'T08', A_PARIS('2026-11-20', 23, 59, 59)), [hugo.id]), 'EL065');
      await ecrire(x, hugo, 'T08', A_PARIS(J.apres, 0));
      const marieApres = await uneManche(x.base, a, marie, J.lendemain, 'T08', [hugo]);
      assert.equal(await signaler(x, marie, marieApres.get(hugo.id), A_PARIS(J.lendemain, 10)), 'retiree');
      assert.deepEqual((await x.base.admin.query('SELECT jusqu_au::text AS j FROM ecriture_suspendue WHERE joueur_id = $1', [hugo.id])).rows
        .map((l: object) => ({ ...l })), [{ j: '2026-11-21' }]);
    });

    test('trois signalements au même moment, sur trois textes : une seule suspension', async () => {
      await ecrire(x, lea, 'T05', A_PARIS(J.mardi, 10));
      await ecrire(x, lea, 'T06', A_PARIS(J.mercredi, 10));
      await ecrire(x, lea, 'T07', A_PARIS(J.jeudi, 10));
      const c5 = await uneManche(x.base, b, hugo, J.mercredi, 'T05', [lea]);
      const c6 = await uneManche(x.base, b, ines, J.jeudi, 'T06', [lea]);
      const c7 = await uneManche(x.base, b, hugo, J.vendredi, 'T07', [lea]);
      const cle = await tenirLaCle(x, lea);
      const r = Promise.all([
        signaler(x, hugo, c5.get(lea.id), A_PARIS(J.mercredi, 19)), signaler(x, ines, c6.get(lea.id), A_PARIS(J.jeudi, 19)),
        signaler(x, hugo, c7.get(lea.id), A_PARIS(J.vendredi, 10)),
      ]);
      await enAttente(x, 3, 'cloison_retirer_ecrite', await session(cle));
      await lacher(cle);
      assert.deepEqual(await r, ['retiree', 'retiree', 'retiree']);
      // Quel que soit l'ordre d'arrivée après la clé : le jour ne recule pas, le troisième est daté du vendredi, la
      // suspension aussi, sur les trois lignes.
      assert.deepEqual((await x.base.admin.query('SELECT jusqu_au::text AS j FROM ecriture_suspendue WHERE joueur_id = $1', [lea.id])).rows
        .map((l: object) => ({ ...l })), [{ j: '2026-11-22' }]);
      assert.deepEqual((await x.base.admin.query('SELECT DISTINCT suspension_le::text AS s FROM retrait_ecrite WHERE joueur_id = $1', [lea.id])).rows
        .map((l: object) => ({ ...l })), [{ s: J.vendredi }]);
      const jours = (await x.base.admin.query<{ t: string; le: string }>('SELECT texte_id AS t, retiree_le::text AS le FROM retrait_ecrite WHERE joueur_id = $1',
        [lea.id])).rows;
      const propre = new Map([['T05', J.mercredi], ['T06', J.jeudi], ['T07', J.vendredi]]);
      assert.equal(jours.length, 3);
      for (const l of jours) assert.ok(l.le >= (propre.get(l.t) ?? '9') && l.le <= J.vendredi, l.t);
    });

    test('« Effacer ma phrase » : à toute heure ; le même effet qu’un retrait, le même journal, sans compter ni annonce, sans nouvelle phrase ; la trace reste', async () => {
      await ecrire(x, ines, 'T05', A_PARIS(J.mardi, 10));
      assert.ok((await phrasesLues(x, hugo, A_PARIS(J.mercredi, 10))).includes('Ines:T05'));
      const soir = A_PARIS(J.mardi, 20);
      const traces = (await x.base.admin.query('SELECT numero, jour, chiffre FROM trace_ecrite ORDER BY numero')).rows;
      assert.equal(await effacerMaPhrase(x, noe, 'T05', soir), 'introuvable');
      assert.equal(await effacerMaPhrase(x, ines, 'T05', soir), 'effacee', 'avant la révélation, pendant que le cercle devine');
      assert.equal(await effacerMaPhrase(x, ines, 'T05', soir), 'deja_retiree');
      assert.equal(await compter(x, 'SELECT 1 FROM raison_ecrite_texte WHERE joueur_id = $1', [ines.id]), 0);
      assert.deepEqual((await x.base.admin.query(`SELECT retiree_le::text AS le, retiree_par AS par, retrait_vu AS vu FROM raison_ecrite_retiree
        WHERE joueur_id = $1`, [ines.id])).rows.map((l: object) => ({ ...l })), [{ le: J.mardi, par: 'auteur_avant_revelation', vu: true }], 'pas d’annonce');
      assert.deepEqual((await commeJoueur(x.base, hugo.id, (c) => c.query("SELECT effacee_avant_revelation AS e FROM raison_ecrite WHERE joueur_id = $1",
        [ines.id]), undefined, A_PARIS(J.mercredi, 10))).rows.map((l: object) => ({ ...l })), [{ e: true }], 'le proche (le moteur) le lit sur la marque');
      assert.equal(await compter(x, "SELECT 1 FROM retrait_ecrite WHERE joueur_id = $1 AND retiree_par = 'auteur_avant_revelation' AND suspension_le IS NULL",
        [ines.id]), 1);
      assert.deepEqual((await x.base.admin.query('SELECT numero, jour, chiffre FROM trace_ecrite ORDER BY numero')).rows, traces, 'la trace reste, intacte');
      assert.equal(await refus(x, commeJoueur(x.base, ines.id, (c) => c.query('SELECT cloison_ecrire_raison($1, 1::smallint, $2, gen_random_uuid(), $3)',
        ['T05', chiffrerLaPhrase(ines.id, 'T05', PHRASE), Buffer.alloc(69)]), undefined, soir), [ines.id]), 'EL063', 'pas de nouvelle phrase pour ce texte');
      assert.ok(!(await phrasesLues(x, hugo, A_PARIS(J.mercredi, 10))).includes('Ines:T05'), 'Hugo, son proche, ne la lit plus');
      // Elle ne compte pas : avec un seuil de deux, un retrait sur signalement ne suspend pas.
      await ecrire(x, ines, 'T06', A_PARIS(J.mercredi, 10));
      const c = await uneManche(x.base, b, hugo, J.jeudi, 'T06', [ines]);
      assert.equal(await signaler(x, hugo, c.get(ines.id), A_PARIS(J.jeudi, 10), { ...RETRAITS_PAR_DEFAUT, seuil: 2 }), 'retiree');
      assert.equal(await compter(x, 'SELECT 1 FROM ecriture_suspendue WHERE joueur_id = $1', [ines.id]), 0);
      // Après la révélation (18h le lendemain du texte) : le retrait le dit, la marque ne change pas.
      await ecrire(x, ines, 'T07', A_PARIS(J.jeudi, 10));
      assert.equal(await effacerMaPhrase(x, ines, 'T07', A_PARIS(J.vendredi, 18)), 'effacee');
      assert.deepEqual((await x.base.admin.query(`SELECT t.retiree_par AS par, t.retrait_vu AS vu, e.effacee_avant_revelation AS e
        FROM raison_ecrite_retiree t JOIN raison_ecrite e USING (joueur_id, texte_id) WHERE t.joueur_id = $1 AND t.texte_id = 'T07'`,
      [ines.id])).rows.map((l: object) => ({ ...l })), [{ par: 'auteur_apres_revelation', vu: true, e: false }]);
    });

    test('deux signalements autour de minuit, passés dans le désordre : le jour ne recule pas ; le cœur ne s’appelle que par ses portes ; un journal divergent ne bloque aucune des deux portes (D-169 point 4)', async () => {
      const [eve, max] = [await nouveauJoueur(x.base, 'Eve-E3', 'E'), await nouveauJoueur(x.base, 'Max-E3', 'X')];
      x.noms.set(eve.id, 'Eve'); x.noms.set(max.id, 'Max');
      const e = await creerCercle(x.base, max, 'Club-E3');
      await entrer(x.base, e, await inviter(x.base, e, max), eve);
      await accepter(x.base, eve, 1, A_PARIS(J.lundi, 9));
      for (const [t, jour] of [['T05', J.mardi], ['T06', J.mercredi], ['T07', J.jeudi]] as const) await ecrire(x, eve, t, A_PARIS(jour, 10));
      // Le cœur, appelé en direct par un proche sous le module du jeu : refusé, rien ne part.
      assert.equal(await refus(x, commeJoueur(x.base, max.id, (c) => c.query("SELECT cloison_retrait_de_phrase($1, 'T05', 'lecteur', 1, 1, 365)",
        [eve.id]), undefined, A_PARIS(J.mardi, 12)), [eve.id]), mode === 'roles' ? '42501' : 'EL068');
      assert.equal(await compter(x, 'SELECT 1 FROM raison_ecrite_texte WHERE joueur_id = $1', [eve.id]), 3);
      assert.equal(await compter(x, 'SELECT 1 FROM ecriture_suspendue WHERE joueur_id = $1', [eve.id]), 0);
      // Le signalement de jeudi passe le premier ; celui parti mercredi à 23h59 passe ensuite, et atteint le seuil.
      const regle: ReglagesDesRetraits = { seuil: 2, fenetreJours: 90, suspensionJours: 30 };
      const c6 = await uneManche(x.base, e, max, J.jeudi, 'T06', [eve]);
      const c5 = await uneManche(x.base, e, max, J.mercredi, 'T05', [eve]);
      assert.equal(await signaler(x, max, c6.get(eve.id), A_PARIS(J.jeudi, 0, 0, 1), regle), 'retiree');
      assert.equal(await signaler(x, max, c5.get(eve.id), A_PARIS(J.mercredi, 23, 59, 59), regle), 'retiree');
      assert.deepEqual((await x.base.admin.query(`SELECT texte_id AS t, retiree_le::text AS le, suspension_le::text AS s FROM retrait_ecrite
        WHERE joueur_id = $1 ORDER BY 1`, [eve.id])).rows.map((l: object) => ({ ...l })), [{ t: 'T05', le: J.jeudi, s: J.jeudi }, { t: 'T06', le: J.jeudi, s: J.jeudi }]);
      assert.deepEqual((await x.base.admin.query('SELECT jusqu_au::text AS j FROM ecriture_suspendue WHERE joueur_id = $1', [eve.id])).rows
        .map((l: object) => ({ ...l })), [{ j: '2026-11-21' }]);
      // Une ligne du journal déjà là pour la phrase de jeudi, d'une autre origine (« son auteur ») : « Signaler » efface
      // quand même la phrase, pour tout le monde ; la ligne n'est pas réécrite ; l'auteur a son annonce ; ce retrait
      // compte dans le total de l'année, pas vers la suspension (avec un seuil de un, un retrait ordinaire la
      // prolongerait) ; le motif est compté.
      const totaux = async () => Object.fromEntries((await x.base.admin.query<{ s: string; n: number }>(
        'SELECT sorte AS s, nombre AS n FROM total_retrait_ecrite WHERE annee = 2026')).rows.map((l) => [l.s, l.n]));
      const avant = await totaux();
      await x.base.admin.query("INSERT INTO retrait_ecrite (joueur_id, texte_id, retiree_le, retiree_par) VALUES ($1, 'T07', $2, 'auteur_apres_revelation')",
        [eve.id, J.vendredi]);
      const c7 = await uneManche(x.base, e, max, J.vendredi, 'T07', [eve]);
      assert.equal(await signaler(x, max, c7.get(eve.id), A_PARIS(J.vendredi, 10), { ...regle, seuil: 1 }), 'retiree');
      assert.equal(await compter(x, "SELECT 1 FROM raison_ecrite_texte WHERE joueur_id = $1 AND texte_id = 'T07'", [eve.id]), 0, 'la phrase est partie');
      assert.deepEqual((await x.base.admin.query(`SELECT retiree_le::text AS le, retiree_par AS par, suspension_le AS s FROM retrait_ecrite
        WHERE joueur_id = $1 AND texte_id = 'T07'`, [eve.id])).rows.map((l: object) => ({ ...l })),
      [{ le: J.vendredi, par: 'auteur_apres_revelation', s: null }], 'la ligne déjà là, telle quelle');
      assert.deepEqual((await x.base.admin.query(`SELECT retiree_par AS par, retrait_vu AS vu FROM raison_ecrite_retiree
        WHERE joueur_id = $1 AND texte_id = 'T07'`, [eve.id])).rows.map((l: object) => ({ ...l })), [{ par: 'lecteur', vu: false }], 'l’annonce est due');
      assert.deepEqual((await x.base.admin.query('SELECT jusqu_au::text AS j FROM ecriture_suspendue WHERE joueur_id = $1', [eve.id])).rows
        .map((l: object) => ({ ...l })), [{ j: '2026-11-21' }], 'pas de suspension de plus');
      const apresSignaler = await totaux();
      assert.equal(apresSignaler.retrait_sur_signalement, (avant.retrait_sur_signalement ?? 0) + 1, 'compté dans le total de l’année');
      assert.equal(apresSignaler.suspension, avant.suspension);
      assert.equal(apresSignaler.journal_divergent, (avant.journal_divergent ?? 0) + 1, 'le motif');
      // « Effacer ma phrase » de même, sur une ligne « un lecteur » déjà là : la phrase part, la ligne reste, rien ne
      // compte, sauf le motif.
      await accepter(x.base, max, 1, A_PARIS(J.jeudi, 9));
      await ecrire(x, max, 'T07', A_PARIS(J.jeudi, 10));
      await x.base.admin.query("INSERT INTO retrait_ecrite (joueur_id, texte_id, retiree_le, retiree_par) VALUES ($1, 'T07', $2, 'lecteur')",
        [max.id, J.jeudi]);
      assert.equal(await effacerMaPhrase(x, max, 'T07', A_PARIS(J.vendredi, 11)), 'effacee');
      assert.equal(await compter(x, "SELECT 1 FROM raison_ecrite_texte WHERE joueur_id = $1 AND texte_id = 'T07'", [max.id]), 0, 'sa phrase est partie');
      assert.deepEqual((await x.base.admin.query(`SELECT t.retiree_par AS par, t.retrait_vu AS vu, e.effacee_avant_revelation AS e, j.retiree_par AS ligne
        FROM raison_ecrite_retiree t JOIN raison_ecrite e USING (joueur_id, texte_id) JOIN retrait_ecrite j USING (joueur_id, texte_id)
        WHERE t.joueur_id = $1 AND t.texte_id = 'T07'`, [max.id])).rows.map((l: object) => ({ ...l })),
      [{ par: 'auteur_avant_revelation', vu: true, e: true, ligne: 'lecteur' }]);
      assert.equal(await compter(x, 'SELECT 1 FROM ecriture_suspendue WHERE joueur_id = $1', [max.id]), 0);
      const apresEffacer = await totaux();
      assert.equal(apresEffacer.retrait_sur_signalement, apresSignaler.retrait_sur_signalement, 'un effacement n’est pas un retrait');
      assert.equal(apresEffacer.suspension, apresSignaler.suspension);
      assert.equal(apresEffacer.journal_divergent, (apresSignaler.journal_divergent ?? 0) + 1, 'le motif');
      // Le total annuel : aucun module du jeu, ni le ménage, ne le lit ; le propriétaire, oui.
      for (const m of ['jeu', 'menage'] as const) {
        assert.equal(await issue(enTransaction(x.base.module(m), {}, (c) => c.query('SELECT * FROM total_retrait_ecrite'))), refuse, m);
      }
      assert.ok(Number(await issue(x.base.module('proprietaire').query('SELECT * FROM total_retrait_ecrite'))) >= 3);
      // La ligne « un lecteur » de Max, d'une autre origine (son retrait dit « son auteur »), ne compte jamais vers la
      // suspension : un vrai signalement plus tard, au seuil de deux, ne le suspend pas (revue 4, D5).
      await ecrire(x, max, 'T08', A_PARIS(J.apres, 10));
      const c8 = await uneManche(x.base, e, eve, J.lendemain, 'T08', [max]);
      assert.equal(await signaler(x, eve, c8.get(max.id), A_PARIS(J.lendemain, 10), regle), 'retiree');
      assert.equal(await compter(x, 'SELECT 1 FROM ecriture_suspendue WHERE joueur_id = $1', [max.id]), 0);
      assert.equal(await compter(x, 'SELECT 1 FROM retrait_ecrite WHERE joueur_id = $1 AND suspension_le IS NOT NULL', [max.id]), 0);
    });

    /** Un auteur et un proche, dans un cercle à eux ; l'auteur a accepté les règles lundi et écrit mardi, mercredi et jeudi. */
    const unAuteurEtSonProche = async (n: string) => {
      const [auteur, proche] = [await nouveauJoueur(x.base, `Aut-${n}`, 'A'), await nouveauJoueur(x.base, `Pro-${n}`, 'P')];
      x.noms.set(auteur.id, `Aut${n}`); x.noms.set(proche.id, `Pro${n}`);
      const k = await creerCercle(x.base, proche, `Club-${n}`);
      await entrer(x.base, k, await inviter(x.base, k, proche), auteur);
      await accepter(x.base, auteur, 1, A_PARIS(J.lundi, 9));
      for (const [t, jour] of [['T05', J.mardi], ['T06', J.mercredi], ['T07', J.jeudi]] as const) await ecrire(x, auteur, t, A_PARIS(jour, 10));
      const lues = async (instant: Date) => (await phrasesLues(x, proche, instant)).filter((c) => c.startsWith(`Aut${n}:`));
      return { auteur, proche, k, lues };
    };

    test('« Signaler » : la phrase encore là, avec un retrait déjà là, part quand même ; la ligne du journal qui le contredit ne compte jamais vers la suspension (revue 4, D1 et D5)', async () => {
      const { auteur, proche, k, lues } = await unAuteurEtSonProche('D1s');
      await x.base.admin.query(`INSERT INTO raison_ecrite_retiree (joueur_id, texte_id, retiree_le, retiree_par, retrait_vu)
        VALUES ($1, 'T05', $2, 'lecteur', false)`, [auteur.id, J.mardi]);
      const soir = A_PARIS(J.mercredi, 19);
      assert.deepEqual(await lues(soir), ['AutD1s:T05', 'AutD1s:T06']);
      const regle: ReglagesDesRetraits = { seuil: 2, fenetreJours: 90, suspensionJours: 30 };
      const m5 = await uneManche(x.base, k, proche, J.mercredi, 'T05', [auteur]);
      assert.equal(await signaler(x, proche, m5.get(auteur.id), soir, regle), 'retiree');
      assert.deepEqual(await lues(soir), ['AutD1s:T06'], 'le proche ne la lit plus');
      assert.equal(await signaler(x, proche, m5.get(auteur.id), soir, regle), 'deja_retiree');
      // Le retrait déjà là n'est pas réécrit ; la ligne du journal s'écrit, du jour : elle le contredit.
      assert.deepEqual((await x.base.admin.query(`SELECT t.retiree_le::text AS le, t.retiree_par AS par, j.retiree_le::text AS jle, j.retiree_par AS jpar
        FROM raison_ecrite_retiree t JOIN retrait_ecrite j USING (joueur_id, texte_id) WHERE t.joueur_id = $1`, [auteur.id]))
        .rows.map((l: object) => ({ ...l })), [{ le: J.mardi, par: 'lecteur', jle: J.mercredi, jpar: 'lecteur' }]);
      // Un vrai signalement vendredi, au seuil de deux : la ligne de mercredi ne compte pas ; pas de suspension.
      const m7 = await uneManche(x.base, k, proche, J.vendredi, 'T07', [auteur]);
      assert.equal(await signaler(x, proche, m7.get(auteur.id), A_PARIS(J.vendredi, 10), regle), 'retiree');
      assert.equal(await compter(x, 'SELECT 1 FROM ecriture_suspendue WHERE joueur_id = $1', [auteur.id]), 0);
      assert.equal(await compter(x, 'SELECT 1 FROM retrait_ecrite WHERE joueur_id = $1 AND suspension_le IS NOT NULL', [auteur.id]), 0);
    });

    test('« Effacer ma phrase » : la phrase encore là, avec un retrait déjà là, part quand même (revue 4, D1)', async () => {
      const { auteur, lues } = await unAuteurEtSonProche('D1e');
      await x.base.admin.query(`INSERT INTO raison_ecrite_retiree (joueur_id, texte_id, retiree_le, retiree_par, retrait_vu)
        VALUES ($1, 'T06', $2, 'lecteur', false)`, [auteur.id, J.mercredi]);
      assert.deepEqual(await lues(A_PARIS(J.mercredi, 19)), ['AutD1e:T05', 'AutD1e:T06']);
      assert.equal(await effacerMaPhrase(x, auteur, 'T06', A_PARIS(J.mercredi, 20)), 'effacee');
      assert.deepEqual(await lues(A_PARIS(J.mercredi, 21)), ['AutD1e:T05'], 'le proche ne la lit plus');
      assert.equal(await effacerMaPhrase(x, auteur, 'T06', A_PARIS(J.mercredi, 21)), 'deja_retiree');
      assert.deepEqual((await x.base.admin.query(`SELECT t.retiree_le::text AS le, t.retiree_par AS par, j.retiree_le::text AS jle, j.retiree_par AS jpar
        FROM raison_ecrite_retiree t JOIN retrait_ecrite j USING (joueur_id, texte_id) WHERE t.joueur_id = $1`, [auteur.id]))
        .rows.map((l: object) => ({ ...l })), [{ le: J.mercredi, par: 'lecteur', jle: J.mercredi, jpar: 'auteur_avant_revelation' }]);
      assert.equal(await compter(x, 'SELECT 1 FROM raison_ecrite_texte WHERE joueur_id = $1', [auteur.id]), 2);
    });

    test('le point de sauvegarde, sa détection : la ligne de la transaction, d’un point de sauvegarde, d’avant, un numéro très ancien, un numéro dans l’avenir', async () => {
      const c = await x.base.admin.connect();
      try {
        await c.query('CREATE TEMP TABLE sonde_xid (a int)');
        await c.query('INSERT INTO sonde_xid VALUES (1)');
        await c.query('BEGIN');
        await c.query('INSERT INTO sonde_xid VALUES (2)');
        await c.query('SAVEPOINT s');
        await c.query('INSERT INTO sonde_xid VALUES (3)');
        await c.query('RELEASE SAVEPOINT s');
        const r = await c.query<{ a: number; p: boolean }>('SELECT a, raison_ecrite_point_de_sauvegarde(xmin) AS p FROM sonde_xid ORDER BY a');
        assert.deepEqual(r.rows.map((l) => [l.a, l.p]), [[1, false], [2, false], [3, true]]);
        const bords = await c.query<{ ancien: boolean; avenir: boolean }>(`SELECT raison_ecrite_point_de_sauvegarde('3'::xid) AS ancien,
          raison_ecrite_point_de_sauvegarde(((pg_current_xact_id()::text::bigint + 1000) & 4294967295)::text::xid) AS avenir`);
        assert.deepEqual({ ...bords.rows[0] }, { ancien: false, avenir: false });
        await c.query('ROLLBACK');
      } finally {
        c.release(true);
      }
    });

    test('la fenêtre de 90 jours et la suspension, aux bornes ; l’auteur effacé pendant qu’on le signale', async () => {
      const [ana, bob] = [await nouveauJoueur(x.base, 'Ana-E3', 'A'), await nouveauJoueur(x.base, 'Bob-E3', 'B')];
      x.noms.set(ana.id, 'Ana'); x.noms.set(bob.id, 'Bob');
      const e = await creerCercle(x.base, bob, 'Voisins-E3');
      await entrer(x.base, e, await inviter(x.base, e, bob), ana);
      await accepter(x.base, ana, 1, A_PARIS(J.lundi, 9));
      for (const [t, jour] of [['T05', J.mardi], ['T06', J.mercredi], ['T07', J.jeudi]] as const) await ecrire(x, ana, t, A_PARIS(jour, 10));
      const regle = (seuil: number): ReglagesDesRetraits => ({ seuil, fenetreJours: 90, suspensionJours: 30 });
      // Un retrait d'été, tel que le cœur l'aurait laissé : la réponse, son retrait et sa ligne, du même jour (une ligne
      // « un lecteur » ne compte que si le retrait de sa phrase dit la même chose ; revue 4, D5).
      const ancien = async (texte: string, le: string) => {
        await x.base.admin.query("INSERT INTO reponse (joueur_id, texte_id, moment, chiffre, consentement_id) VALUES ($1, $2, 'jour', $3, $4)",
          [ana.id, texte, Buffer.alloc(31), ana.consentement]);
        await x.base.admin.query(`INSERT INTO raison_ecrite_retiree (joueur_id, texte_id, retiree_le, retiree_par, retrait_vu)
          VALUES ($1, $2, $3, 'lecteur', true)`, [ana.id, texte, le]);
        await x.base.admin.query("INSERT INTO retrait_ecrite (joueur_id, texte_id, retiree_le, retiree_par) VALUES ($1, $2, $3, 'lecteur')", [ana.id, texte, le]);
      };
      // Le 22 octobre, la fenêtre va du 25 juillet au 22 : un retrait du 24 juillet (90 jours avant) ne compte pas.
      await ancien('T01', '2026-07-24');
      const c6 = await uneManche(x.base, e, bob, J.jeudi, 'T06', [ana]);
      assert.equal(await signaler(x, bob, c6.get(ana.id), A_PARIS(J.jeudi, 10), regle(2)), 'retiree');
      assert.equal(await compter(x, 'SELECT 1 FROM ecriture_suspendue WHERE joueur_id = $1', [ana.id]), 0, '90 jours avant : hors de la fenêtre');
      // Le 23, un retrait du 26 juillet (89 jours avant) compte : trois, la suspension.
      await ancien('T02', '2026-07-26');
      const c7 = await uneManche(x.base, e, bob, J.vendredi, 'T07', [ana]);
      assert.equal(await signaler(x, bob, c7.get(ana.id), A_PARIS(J.vendredi, 10), regle(3)), 'retiree');
      assert.deepEqual((await x.base.admin.query('SELECT jusqu_au::text AS j FROM ecriture_suspendue WHERE joueur_id = $1', [ana.id])).rows
        .map((l: object) => ({ ...l })), [{ j: '2026-11-22' }]);
      assert.deepEqual((await x.base.admin.query(`SELECT texte_id AS t, suspension_le::text AS s FROM retrait_ecrite WHERE joueur_id = $1 ORDER BY 1`,
        [ana.id])).rows.map((l: object) => ({ ...l })),
      [{ t: 'T01', s: null }, { t: 'T02', s: J.vendredi }, { t: 'T06', s: J.vendredi }, { t: 'T07', s: J.vendredi }]);
      // « Tout effacer » d'Ana commence ; Bob signale sa phrase de mardi pendant ce temps : il attend la ligne d'Ana, qui
      // part ; « introuvable », et rien n'est écrit.
      const c5 = await uneManche(x.base, e, bob, J.mercredi, 'T05', [ana]);
      const traces = await compter(x, 'SELECT 1 FROM trace_ecrite');
      let signale: Promise<string> | undefined;
      await enTransaction(x.base.module('menage'), { instant: A_PARIS(J.mercredi, 19) }, async (c) => {
        await effacerJoueurs(c, [ana.id], J.mercredi);
        signale = signaler(x, bob, c5.get(ana.id), A_PARIS(J.mercredi, 19));
        await enAttente(x, 1, 'cloison_retirer_ecrite', await session(c));
      });
      assert.equal(await signale, 'introuvable');
      assert.deepEqual(await restesDansLaRaisonEcrite(x.base.module('menage'), ana.id), []);
      assert.equal(await compter(x, 'SELECT 1 FROM trace_ecrite'), traces);
    });

    test('le cercle de démonstration : la phrase d’un joueur inventé, sans trace ; signalée, il n’est jamais suspendu ; le relecteur, sans trace dans son cercle de démonstration, avec une ligne dans un vrai cercle (D-167)', async () => {
      const remi = await nouveauJoueur(x.base, 'Remi-E3', 'R');
      const zoe = await nouveauJoueur(x.base, 'Zoe-E3', 'Z');
      x.noms.set(remi.id, 'Remi'); x.noms.set(zoe.id, 'Zoe');
      const d = await creerCercle(x.base, remi, 'Demo-E3');
      await entrer(x.base, d, await inviter(x.base, d, remi), zoe);
      await x.base.admin.query('INSERT INTO demonstration_cercle (cercle_id, nait_le) VALUES ($1, now())', [d.id]);
      await x.base.admin.query('INSERT INTO demonstration_joueur (joueur_id, cercle_id, rang) VALUES ($1, $2, 1)', [zoe.id, d.id]);
      const traces = await compter(x, 'SELECT 1 FROM trace_ecrite');
      const mardi = A_PARIS(J.mardi, 10);
      const nee = await commeJoueur(x.base, remi.id, async (c) => {
        await c.query("SELECT demonstration_repondre($1, 'T05', 'jour', $2)", [zoe.id, Buffer.alloc(31, 1)]);
        return (await c.query<{ ok: boolean }>("SELECT demonstration_ecrire($1, 'T05', $2) AS ok", [zoe.id, chiffrerLaPhrase(zoe.id, 'T05', PHRASE)])).rows[0]?.ok;
      }, undefined, mardi);
      assert.equal(nee, true);
      assert.equal(await commeJoueur(x.base, remi.id, async (c) => (await c.query<{ ok: boolean }>(
        "SELECT demonstration_ecrire($1, 'T05', $2) AS ok", [zoe.id, chiffrerLaPhrase(zoe.id, 'T05', PHRASE)])).rows[0]?.ok, undefined, mardi), false,
      'après coup : rien');
      assert.equal(await compter(x, 'SELECT 1 FROM trace_ecrite'), traces, 'le joueur inventé : pas de trace');
      // Seul le module du jeu l'appelle.
      for (const m of ['menage', 'proprietaire'] as const) {
        assert.equal(await refus(x, enTransaction(x.base.module(m), { instant: mardi }, (c) => c.query("SELECT demonstration_ecrire($1, 'T05', $2)",
          [zoe.id, chiffrerLaPhrase(zoe.id, 'T05', PHRASE)])), [zoe.id]), mode === 'roles' && m === 'menage' ? '42501' : 'EL068', m);
      }
      // Remi, le relecteur, seul dans son cercle de démonstration : sa phrase n'a pas de ligne (l'exception vise le
      // cercle, D-167) ; elle est écrite jamais montrée, sans marque (D-169 point 2). Le joueur inventé a la sienne.
      await accepter(x.base, remi, 1, mardi);
      await ecrire(x, remi, 'T05', A_PARIS(J.mardi, 11));
      assert.equal(await compter(x, 'SELECT 1 FROM trace_ecrite'), traces, 'Remi, dans son cercle de démonstration : pas de ligne');
      assert.equal(await compter(x, "SELECT 1 FROM raison_ecrite_texte WHERE joueur_id = $1 AND texte_id = 'T05' AND jamais_montree", [remi.id]), 1);
      assert.equal(await compter(x, "SELECT 1 FROM raison_ecrite WHERE joueur_id = $1 AND texte_id = 'T05'", [remi.id]), 0, 'pas de marque');
      assert.equal(await compter(x, "SELECT 1 FROM raison_ecrite WHERE joueur_id = $1 AND texte_id = 'T05'", [zoe.id]), 1, 'le joueur inventé : sa marque');
      assert.deepEqual(await phrasesLues(x, remi, A_PARIS(J.mercredi, 19)), ['Remi:T05', 'Zoe:T05']);
      const m = await uneManche(x.base, d, remi, J.mercredi, 'T05', [zoe]);
      assert.equal(await signaler(x, remi, m.get(zoe.id), A_PARIS(J.mercredi, 19), UN_JOUR), 'retiree');
      assert.equal(await compter(x, 'SELECT 1 FROM ecriture_suspendue WHERE joueur_id = $1', [zoe.id]), 0);
      // Le même compte crée ensuite un vrai cercle, où Tom entre. Sa phrase de mardi, écrite sans trace, reste cachée à
      // Tom, même dans sa fenêtre ; sa phrase de mercredi a sa ligne, et Tom la lit. Un vrai cercle suffit, même s'il
      // reste dans son cercle de démonstration.
      const tom = await nouveauJoueur(x.base, 'Tom-E3', 'T');
      x.noms.set(tom.id, 'Tom');
      const v = await creerCercle(x.base, remi, 'Vrai-E3');
      await entrer(x.base, v, await inviter(x.base, v, remi), tom);
      await ecrire(x, remi, 'T06', A_PARIS(J.mercredi, 11));
      assert.equal(await compter(x, 'SELECT 1 FROM trace_ecrite'), traces + 1, 'Remi, dans un vrai cercle : une ligne');
      assert.equal(await compter(x, "SELECT 1 FROM raison_ecrite_texte WHERE joueur_id = $1 AND texte_id = 'T06' AND NOT jamais_montree", [remi.id]), 1);
      assert.equal(await compter(x, "SELECT 1 FROM raison_ecrite WHERE joueur_id = $1 AND texte_id = 'T06'", [remi.id]), 1, 'et sa marque');
      assert.deepEqual((await phrasesLues(x, tom, A_PARIS(J.mercredi, 19))).filter((k) => k.startsWith('Remi')), ['Remi:T06']);
      assert.deepEqual((await phrasesLues(x, tom, A_PARIS(J.mercredi, 19), 'raison_ecrite')).filter((k) => k.startsWith('Remi')), ['Remi:T06'],
        'Tom ne voit de marque que sur la phrase qu’il peut lire');
      assert.deepEqual((await phrasesLues(x, remi, A_PARIS(J.mercredi, 19))).filter((k) => k.startsWith('Remi')), ['Remi:T05', 'Remi:T06'],
        'l’auteur lit toujours les siennes');
    });

    test('un relecteur écrit dans son cercle de démonstration, le quitte en gardant son compte, rejoint un vrai cercle avant la fermeture du texte : sa phrase n’y est jamais montrée, n’a ni ligne ni marque, et le proche lit la même chose que pour une réponse sans phrase (D-167 point 3 ; D-169)', async () => {
      const [lou, ugo] = [await nouveauJoueur(x.base, 'Lou-E3', 'L'), await nouveauJoueur(x.base, 'Ugo-E3', 'U')];
      x.noms.set(lou.id, 'Lou'); x.noms.set(ugo.id, 'Ugo');
      const d = await creerCercle(x.base, lou, 'Essai-E3');
      await x.base.admin.query('INSERT INTO demonstration_cercle (cercle_id, nait_le) VALUES ($1, now())', [d.id]);
      await accepter(x.base, lou, 1, A_PARIS(J.mercredi, 9));
      const traces = await compter(x, 'SELECT 1 FROM trace_ecrite');
      await ecrire(x, lou, 'T06', A_PARIS(J.mercredi, 10));
      assert.equal(await compter(x, 'SELECT 1 FROM trace_ecrite'), traces, 'tous ses cercles sont de démonstration : pas de ligne');
      // Il quitte son cercle de démonstration (son compte et sa réponse restent), puis entre dans le vrai cercle d'Ugo,
      // à 12h, avant la fermeture du texte.
      assert.equal(await issue(commeJoueur(x.base, lou.id, (c) => c.query('DELETE FROM membre WHERE joueur_id = $1', [lou.id]),
        undefined, A_PARIS(J.mercredi, 11))), 1);
      const v = await creerCercle(x.base, ugo, 'Voisins-U3');
      await entrer(x.base, v, await inviter(x.base, v, ugo), lou);
      // Ugo voit sa réponse, ni marque ni phrase, même dans sa fenêtre ; « Signaler » ne la trouve pas. Il lit pour Lou
      // la même chose que pour Vic, du même cercle, qui a répondu sans phrase (une réponse « aucune » : sa raison est
      // dans le chiffré de la réponse, que la base ne lit pas) : la réponse, sans marque, sans phrase (D-169 points 2
      // et 7).
      const vic = await nouveauJoueur(x.base, 'Vic-E3', 'V');
      x.noms.set(vic.id, 'Vic');
      await entrer(x.base, v, await inviter(x.base, v, ugo), vic);
      await commeJoueur(x.base, vic.id, (c) => c.query(`INSERT INTO reponse (joueur_id, texte_id, moment, chiffre, consentement_id)
        VALUES ($1, 'T06', 'jour', $2, $3)`, [vic.id, Buffer.alloc(31), vic.consentement]), undefined, A_PARIS(J.mercredi, 12));
      const soir = A_PARIS(J.mercredi, 19);
      const ceQueLit = (auteur: Joueur) => commeJoueur(x.base, ugo.id, async (c) => {
        const compte = async (table: string) => (await c.query(`SELECT 1 FROM ${table} WHERE joueur_id = $1 AND texte_id = 'T06'`, [auteur.id])).rowCount;
        const r = (await c.query<Record<string, unknown>>("SELECT * FROM reponse WHERE joueur_id = $1 AND texte_id = 'T06'", [auteur.id])).rows;
        return { colonnes: r.map((l) => Object.keys(l).sort().join(',')), en_retard: r.map((l) => l.en_retard), moment: r.map((l) => l.moment),
          marque: await compte('raison_ecrite'), phrase: await compte('raison_ecrite_texte'), retrait: await compte('raison_ecrite_retiree') };
      }, undefined, soir);
      const pourLou = await ceQueLit(lou);
      assert.deepEqual(pourLou, await ceQueLit(vic));
      assert.deepEqual({ reponses: pourLou.colonnes.length, marque: pourLou.marque, phrase: pourLou.phrase }, { reponses: 1, marque: 0, phrase: 0 });
      assert.deepEqual((await phrasesLues(x, ugo, soir)).filter((k) => k.startsWith('Lou')), []);
      const m = await uneManche(x.base, v, ugo, J.jeudi, 'T06', [lou]);
      assert.equal(await signaler(x, ugo, m.get(lou.id), A_PARIS(J.jeudi, 10)), 'introuvable');
      assert.deepEqual(await phrasesLues(x, lou, soir), ['Lou:T06'], 'lui la lit toujours');
      assert.equal(await compter(x, 'SELECT 1 FROM trace_ecrite'), traces);
    });

    test('aucun cercle : la phrase est écrite sans ligne ni marque, jamais montrée, et reste cachée au proche d’un cercle rejoint ensuite ; son auteur l’efface sans marque (D-167 ; D-169)', async () => {
      const [kim, ali] = [await nouveauJoueur(x.base, 'Kim-E3', 'K'), await nouveauJoueur(x.base, 'Ali-E3', 'A')];
      x.noms.set(kim.id, 'Kim'); x.noms.set(ali.id, 'Ali');
      await accepter(x.base, kim, 1, A_PARIS(J.mercredi, 9));
      const traces = await compter(x, 'SELECT 1 FROM trace_ecrite');
      await ecrire(x, kim, 'T06', A_PARIS(J.mercredi, 10));
      assert.equal(await compter(x, 'SELECT 1 FROM trace_ecrite'), traces, 'aucun cercle : pas de ligne');
      assert.equal(await compter(x, "SELECT 1 FROM raison_ecrite_texte WHERE joueur_id = $1 AND texte_id = 'T06' AND jamais_montree", [kim.id]), 1);
      assert.equal(await compter(x, 'SELECT 1 FROM raison_ecrite WHERE joueur_id = $1', [kim.id]), 0, 'pas de marque');
      // La base refuse une marque sur une phrase jamais montrée, même écrite à la main dans la même transaction (EL073).
      assert.equal(await refus(x, (async () => {
        const c = await x.base.admin.connect();
        try {
          await c.query('BEGIN');
          await c.query(`SELECT set_config('elenchos.instant', $1, true)`, [A_PARIS(J.jeudi, 10).toISOString()]);
          await c.query("SELECT set_config('elenchos.module', 'cloison', true)");
          await c.query(`INSERT INTO reponse (joueur_id, texte_id, moment, chiffre, consentement_id) VALUES ($1, 'T07', 'jour', $2, $3)`,
            [kim.id, Buffer.alloc(31), kim.consentement]);
          await c.query("INSERT INTO raison_ecrite_texte (joueur_id, texte_id, chiffre, jamais_montree) VALUES ($1, 'T07', $2, true)",
            [kim.id, chiffrerLaPhrase(kim.id, 'T07', PHRASE)]);
          await c.query("INSERT INTO raison_ecrite (joueur_id, texte_id, regles_version) VALUES ($1, 'T07', 1)", [kim.id]);
        } finally {
          await c.query('ROLLBACK');
          c.release();
        }
      })(), [kim.id]), 'EL073');
      const v = await creerCercle(x.base, ali, 'Amis-A3');
      await entrer(x.base, v, await inviter(x.base, v, ali), kim);
      assert.deepEqual((await phrasesLues(x, ali, A_PARIS(J.mercredi, 19))).filter((k) => k.startsWith('Kim')), []);
      assert.deepEqual(await phrasesLues(x, kim, A_PARIS(J.mercredi, 19)), ['Kim:T06'], 'lui la lit toujours');
      // Les contrôles passent sans marque pour les rattraper : les règles pas acceptées, la suspension (revue 4, D7).
      const nils = await nouveauJoueur(x.base, 'Nils-E3', 'N');
      x.noms.set(nils.id, 'Nils');
      assert.equal(await refus(x, ecrire(x, nils, 'T06', A_PARIS(J.mercredi, 10)), [nils.id]), 'EL064');
      await accepter(x.base, nils, 1, A_PARIS(J.mercredi, 9));
      await x.base.admin.query('INSERT INTO ecriture_suspendue (joueur_id, jusqu_au) VALUES ($1, $2)', [nils.id, J.vendredi]);
      assert.equal(await refus(x, ecrire(x, nils, 'T06', A_PARIS(J.mercredi, 10)), [nils.id]), 'EL065');
      assert.equal(await compter(x, 'SELECT 1 FROM reponse WHERE joueur_id = $1', [nils.id]), 0, 'rien d’écrit, la réponse non plus');
      await x.base.admin.query('DELETE FROM ecriture_suspendue WHERE joueur_id = $1', [nils.id]);
      // Il l'efface : « Effacer ma phrase » ne passe pas par la marque ; son retrait le dit, pour lui seul.
      assert.equal(await effacerMaPhrase(x, kim, 'T06', A_PARIS(J.jeudi, 10)), 'effacee');
      assert.equal(await effacerMaPhrase(x, kim, 'T06', A_PARIS(J.jeudi, 11)), 'deja_retiree');
      assert.deepEqual(await phrasesLues(x, kim, A_PARIS(J.jeudi, 12)), []);
      assert.deepEqual(await phrasesLues(x, kim, A_PARIS(J.jeudi, 12), 'raison_ecrite_retiree'), ['Kim:T06']);
      assert.equal(await compter(x, 'SELECT 1 FROM raison_ecrite WHERE joueur_id = $1', [kim.id]), 0, 'toujours pas de marque');
    });

    test('un vrai joueur entré de force dans un cercle de démonstration ne lit pas la phrase du relecteur, et n’en voit pas la marque : la règle ne dépend pas de la garde (D-167 ; D-169)', async () => {
      const [rel, pia] = [await nouveauJoueur(x.base, 'Rel-E3', 'R'), await nouveauJoueur(x.base, 'Pia-E3', 'P')];
      x.noms.set(rel.id, 'Rel'); x.noms.set(pia.id, 'Pia');
      const d = await creerCercle(x.base, rel, 'Essai-R3');
      await x.base.admin.query('INSERT INTO demonstration_cercle (cercle_id, nait_le) VALUES ($1, now())', [d.id]);
      await accepter(x.base, rel, 1, A_PARIS(J.mercredi, 9));
      await ecrire(x, rel, 'T06', A_PARIS(J.mercredi, 10));
      // Pia entre sans passer par la route (qui refuse toute invitation d'un cercle de démonstration) : une ligne posée à
      // la main dans le cercle.
      await x.base.admin.query(`INSERT INTO membre (id, cercle_id, joueur_id, rond, createur, arrive_le)
        VALUES (gen_random_uuid(), $1, $2, 'P', false, now())`, [d.id, pia.id]);
      const soir = A_PARIS(J.mercredi, 19);
      assert.equal(await issue(commeJoueur(x.base, pia.id, (c) => c.query("SELECT 1 FROM reponse WHERE joueur_id = $1 AND texte_id = 'T06'",
        [rel.id]), undefined, soir)), 1, 'elle voit la réponse');
      assert.equal(await issue(commeJoueur(x.base, pia.id, (c) => c.query("SELECT 1 FROM raison_ecrite WHERE joueur_id = $1 AND texte_id = 'T06'",
        [rel.id]), undefined, soir)), 0, 'pas de marque : la phrase a été écrite sans ligne (D-169 point 2)');
      assert.deepEqual((await phrasesLues(x, pia, soir)).filter((k) => k.startsWith('Rel')), [], 'jamais la phrase');
      assert.deepEqual(await phrasesLues(x, rel, soir), ['Rel:T06'], 'le relecteur lit la sienne (D-154 point 7)');
    });

    test('la marque se lit partout où la réponse du jour se lit : masque, affichage coupé et retraits compris (revue du lot 1, verrou 3)', async () => {
      const marquees = new Set((await x.base.admin.query<{ k: string }>("SELECT joueur_id || ':' || texte_id AS k FROM raison_ecrite")).rows.map((l) => l.k));
      assert.ok(marquees.size >= 10);
      await commeJoueur(x.base, marie.id, (c) => c.query('INSERT INTO ecrite_masquee (joueur_id, auteur_id) VALUES ($1, $2)', [marie.id, hugo.id]));
      await commeJoueur(x.base, lea.id, (c) => c.query('INSERT INTO ecrites_cachees (joueur_id) VALUES ($1)', [lea.id]));
      const cles = (r: pg.QueryResult<{ k: string }>) => r.rows.map((l) => l.k).sort();
      for (const j of [marie, paul, hugo, lea, ines, noe]) {
        for (const instant of [A_PARIS(J.lundi, 17), A_PARIS(J.lundi, 18), A_PARIS(J.mercredi, 19), A_PARIS(J.vendredi, 19), A_PARIS(J.apres, 12)]) {
          const vu = await commeJoueur(x.base, j.id, async (c) => ({
            reponses: cles(await c.query("SELECT joueur_id || ':' || texte_id AS k FROM reponse WHERE moment = 'jour'")).filter((k) => marquees.has(k)),
            marques: cles(await c.query("SELECT joueur_id || ':' || texte_id AS k FROM raison_ecrite")),
          }), undefined, instant);
          assert.deepEqual(vu.marques, vu.reponses, `${j.pseudo}, ${instant.toISOString()}`);
        }
      }
      await commeJoueur(x.base, marie.id, (c) => c.query('DELETE FROM ecrite_masquee'));
      await commeJoueur(x.base, lea.id, (c) => c.query('DELETE FROM ecrites_cachees'));
      const menage = await enTransaction(x.base.module('menage'), {}, async (c) => ({
        reponses: cles(await c.query("SELECT joueur_id || ':' || texte_id AS k FROM reponse WHERE moment = 'jour'")).filter((k) => marquees.has(k)),
        marques: cles(await c.query("SELECT joueur_id || ':' || texte_id AS k FROM raison_ecrite")),
      }));
      assert.deepEqual(menage.marques, menage.reponses, 'le ménage');
      assert.equal(menage.marques.length, marquees.size);
    });

    test('« Tout effacer » : plus rien de lui dans les tables de la raison écrite, ses masques et ceux qui le visent compris ; la trace reste', async () => {
      const instant = A_PARIS(J.lendemain, 12);
      await ecrire(x, hugo, 'T09', A_PARIS(J.lendemain, 10)); // sa suspension a pris fin le 21 novembre
      await commeJoueur(x.base, marie.id, (c) => c.query('INSERT INTO ecrite_masquee (joueur_id, auteur_id) VALUES ($1, $2)', [marie.id, hugo.id]));
      await commeJoueur(x.base, hugo.id, async (c) => {
        await c.query('INSERT INTO ecrite_masquee (joueur_id, auteur_id) VALUES ($1, $2)', [hugo.id, paul.id]);
        await c.query('INSERT INTO ecrites_cachees (joueur_id) VALUES ($1)', [hugo.id]);
      });
      const menage = x.base.module('menage');
      assert.deepEqual((await restesDansLaRaisonEcrite(menage, hugo.id)).sort(), ['ecrite_masquee.auteur_id', 'ecrite_masquee.joueur_id',
        'ecrites_cachees.joueur_id', 'ecriture_suspendue.joueur_id', 'raison_ecrite.joueur_id', 'raison_ecrite_retiree.joueur_id',
        'raison_ecrite_texte.joueur_id', 'regles_ecrite_acceptee.joueur_id', 'retrait_ecrite.joueur_id']);
      const traces = (await x.base.admin.query('SELECT numero, jour, chiffre FROM trace_ecrite ORDER BY numero')).rows;
      assert.deepEqual(await toutEffacer(menage, hugo.id, instant), { joueurEfface: true, cerclesEffaces: 0 });
      assert.deepEqual(await restesDansLaRaisonEcrite(menage, hugo.id), []);
      assert.deepEqual(await restesDuJoueur(menage, hugo.id), []);
      assert.deepEqual((await x.base.admin.query('SELECT numero, jour, chiffre FROM trace_ecrite ORDER BY numero')).rows, traces, 'la trace reste, intacte');
      const brut = JSON.stringify((await x.base.admin.query('SELECT * FROM trace_ecrite')).rows);
      for (const t of [hugo.id, hugo.identite]) assert.ok(!brut.includes(t), 'la trace ne le désigne pas en clair');
    });

    test('le ménage : la suspension le jour où elle finit, le journal après sa garde, la trace au bout d’un an ; la phrase reste', async () => {
      const menage = (instant: Date) => enTransaction(x.base.module('menage'), { instant }, (c) => passerLeMenageDeLaRaisonEcrite(c, RETRAITS_PAR_DEFAUT));
      const phrases = await compter(x, 'SELECT 1 FROM raison_ecrite_texte');
      const jours = async (sql: string) => (await x.base.admin.query<{ j: string }>(sql)).rows.map((l) => l.j);
      const suspensions = await jours('SELECT jusqu_au::text AS j FROM ecriture_suspendue ORDER BY 1');
      const b1 = await menage(A_PARIS('2026-11-22', 9));
      assert.equal(b1.suspensionsEchues, suspensions.filter((j) => j <= '2026-11-22').length);
      assert.deepEqual(await jours('SELECT jusqu_au::text AS j FROM ecriture_suspendue ORDER BY 1'), suspensions.filter((j) => j > '2026-11-22'));
      assert.equal(b1.retraitsPurges + b1.tracesPurgees + b1.phrasesEchues, 0);
      const retraits = await jours('SELECT retiree_le::text AS j FROM retrait_ecrite ORDER BY 1');
      const b2 = await menage(A_PARIS('2027-01-20', 9)); // 90 jours après le 22 octobre
      assert.equal(b2.retraitsPurges, retraits.filter((j) => j <= J.jeudi).length);
      assert.deepEqual(await jours('SELECT retiree_le::text AS j FROM retrait_ecrite ORDER BY 1'), retraits.filter((j) => j > J.jeudi));
      const traces = await jours('SELECT jour::text AS j FROM trace_ecrite ORDER BY 1');
      assert.equal((await menage(A_PARIS('2027-10-18', 23))).tracesPurgees, 0, 'un an moins un jour');
      assert.equal((await menage(A_PARIS('2027-10-19', 9))).tracesPurgees, traces.filter((j) => j <= J.lundi).length);
      assert.deepEqual(await jours('SELECT jour::text AS j FROM trace_ecrite ORDER BY 1'), traces.filter((j) => j > J.lundi));
      assert.equal(await compter(x, 'SELECT 1 FROM raison_ecrite_texte'), phrases, 'la phrase est gardée tant que le compte existe');
      // Le ménage n'efface ni une phrase, ni une trace qui n'a pas un an.
      assert.equal(await issue(enTransaction(x.base.module('menage'), {}, (c) => c.query('DELETE FROM raison_ecrite_texte'))), mode === 'roles' ? '42501' : phrases);
      assert.equal(await issue(enTransaction(x.base.module('menage'), {}, (c) => c.query('DELETE FROM trace_ecrite'))), refuse);
    });

    if (mode === 'roles') {
      test('les droits : exactement ceux du brouillon, rien pour PUBLIC ; chaque fonction a ses droits écrits', async () => {
        const tables = Object.keys(CARTE_DE_LA_RAISON_ECRITE);
        const reels = await x.base.admin.query<{ t: string; r: string; p: string }>(
          `SELECT c.relname AS t, coalesce(r.rolname, 'PUBLIC') AS r, x.privilege_type AS p
             FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace CROSS JOIN LATERAL aclexplode(c.relacl) x
             LEFT JOIN pg_roles r ON r.oid = x.grantee
            WHERE n.nspname = $1 AND c.relname = ANY ($2) AND x.grantee <> c.relowner
           UNION ALL
           SELECT c.relname, coalesce(r.rolname, 'PUBLIC'), x.privilege_type || '(' || a.attname || ')'
             FROM pg_attribute a JOIN pg_class c ON c.oid = a.attrelid JOIN pg_namespace n ON n.oid = c.relnamespace
             CROSS JOIN LATERAL aclexplode(a.attacl) x LEFT JOIN pg_roles r ON r.oid = x.grantee
            WHERE n.nspname = $1 AND c.relname = ANY ($2) AND x.grantee <> c.relowner`, [x.base.schema, tables]);
        const attendus: string[] = [];
        const droits = droitsDeLaRaisonEcrite();
        for (const m of MODULES) {
          for (const [t, liste] of Object.entries(droits[m].tables)) {
            for (const d of liste) {
              const k = /^([A-Z]+)(?:\(([a-z_, ]+)\))?$/.exec(d);
              for (const col of k?.[2] ? k[2].split(',').map((s) => `(${s.trim()})`) : ['']) attendus.push(`${t} ${nomRole(m)} ${k?.[1]}${col}`);
            }
          }
        }
        assert.deepEqual(reels.rows.map((l) => `${l.t} ${l.r} ${l.p}`).sort(), attendus.sort());
        // Toutes les fonctions que le brouillon crée, lues dans son texte.
        const noms = [...brouillonDeLaRaisonEcrite().sql.matchAll(/^CREATE FUNCTION ([a-z_]+)\(/gm)].map((k) => k[1] ?? '');
        assert.equal(noms.length, 18);
        const fonctions = await x.base.admin.query<{ f: string; r: string | null; sans: boolean }>(
          `SELECT p.proname || '(' || oidvectortypes(p.proargtypes) || ')' AS f, r.rolname AS r, p.proacl IS NULL AS sans
             FROM pg_proc p JOIN pg_namespace n ON n.oid = p.pronamespace
             LEFT JOIN LATERAL aclexplode(p.proacl) x ON true LEFT JOIN pg_roles r ON r.oid = x.grantee AND x.grantee <> p.proowner
            WHERE n.nspname = $1 AND p.proname = ANY ($2)`, [x.base.schema, noms]);
        assert.equal(fonctions.rows.filter((l) => l.sans).length, 0, 'une fonction sans droits écrits s’ouvre à PUBLIC');
        assert.equal(new Set(fonctions.rows.map((l) => l.f)).size, noms.length);
        const donnees = fonctions.rows.filter((l) => l.r !== null).map((l) => `${l.f} ${l.r}`).sort();
        const prevues = MODULES.flatMap((m) => droits[m].fonctions.map((f) => `${f} ${nomRole(m)}`)).sort();
        assert.deepEqual(donnees, prevues);
        // La liste complète, celle de la fusion, n'a pas de table en double.
        assert.ok(avecLaRaisonEcrite(DROITS).jeu.tables.raison_ecrite);
      });
    }

    test('la carte des données : les tables du brouillon, colonne par colonne ; aucune autre table nouvelle', async () => {
      const reelles = await colonnesReelles(x.base.admin, x.base.schema);
      for (const [t, def] of Object.entries(CARTE_DE_LA_RAISON_ECRITE)) assert.deepEqual(reelles[t]?.sort(), Object.keys(def.colonnes).sort(), t);
      assert.deepEqual(Object.keys(reelles).filter((t) => !(t in CARTE) && !(t in CARTE_DE_LA_RAISON_ECRITE)), []);
    });
  });
}

// ------------------------------------------------------------------------------------------------------------------
// Le journal des retraits, les choix de blocage et une sauvegarde restaurée (plan, 2.4 ; src/base/LISEZMOI.md,
// « Restaurer une sauvegarde » ; revue du lot 3, points 4.1, 5.1 et 6.6). Après la copie : un troisième retrait, qui
// suspend Hugo ; « Effacer ma phrase » de Paul, après la révélation, et sur une phrase écrite depuis la copie, avant ;
// Noé, né depuis, signalé ; Inès, dans la copie, qui fait « Tout effacer » ; un masque posé, un autre levé, l'affichage
// coupé. La copie restaurée les fait revenir ; les listes lues avant la restauration les refont, et la vérification
// le compte.

for (const mode of ['roles', 'repli'] as ModeRoles[]) {
  describe(`Le journal des retraits, et une sauvegarde restaurée, mode « ${mode} »`, () => {
    const x = { noms: new Map<string, string>() } as Ctx;
    let marie: Joueur; let paul: Joueur; let hugo: Joueur; let ines: Joueur; let noe: Joueur;
    let dossier = '';
    let lus: JournalDesRetraits;
    let choix: ChoixEcrits;
    let tracesDeLaCopie = 0;
    const copie = () => join(dossier, 'copie.dump');
    const liste = async (sql: string) => (await x.base.admin.query<{ k: string }>(sql)).rows.map((l) => l.k);
    const etat = async () => ({
      phrases: await liste("SELECT joueur_id || ':' || texte_id AS k FROM raison_ecrite_texte ORDER BY 1"),
      marques: await liste("SELECT joueur_id || ':' || texte_id || ':' || effacee_avant_revelation AS k FROM raison_ecrite ORDER BY 1"),
      retraits: await liste("SELECT joueur_id || ':' || texte_id || ':' || retiree_le || ':' || retiree_par || ':' || retrait_vu AS k FROM raison_ecrite_retiree ORDER BY 1"),
      journal: await liste("SELECT joueur_id || ':' || texte_id || ':' || retiree_le || ':' || coalesce(suspension_le::text, '-') || ':' || retiree_par AS k FROM retrait_ecrite ORDER BY 1"),
      suspensions: await liste("SELECT joueur_id || ':' || jusqu_au AS k FROM ecriture_suspendue ORDER BY 1"),
      masques: await liste("SELECT joueur_id || ':' || auteur_id AS k FROM ecrite_masquee ORDER BY 1"),
      caches: await liste('SELECT joueur_id::text AS k FROM ecrites_cachees ORDER BY 1'),
    });
    let apres: Awaited<ReturnType<typeof etat>>;
    /** L'état d'après, sans ce que la copie n'a pas : Noé, né depuis, et la phrase de Paul écrite depuis. */
    const attendu = () => Object.fromEntries(Object.entries(apres).map(([k, v]) => [k,
      v.filter((e) => !e.includes(noe.id) && !e.startsWith(`${paul.id}:T06`))])) as typeof apres;

    before(async () => {
      x.base = await baseAvecLeBrouillon(mode);
      await contenuPublic(x.base);
      [marie, paul, hugo, ines] = [await nouveauJoueur(x.base, 'Marie-R3', 'M'), await nouveauJoueur(x.base, 'Paul-R3', 'P'),
        await nouveauJoueur(x.base, 'Hugo-R3', 'H'), await nouveauJoueur(x.base, 'Ines-R3', 'I')];
      const a = await creerCercle(x.base, marie, 'Famille-R3');
      for (const j of [paul, hugo, ines]) await entrer(x.base, a, await inviter(x.base, a, marie), j);
      await x.base.module('proprietaire').query('INSERT INTO regles_ecrite (version, empreinte) VALUES (1, $1)', [empreinteDe('regles-v1')]);
      for (const j of [hugo, paul, ines]) await accepter(x.base, j, 1, A_PARIS(J.lundi, 9));
      await ecrire(x, hugo, 'T04', A_PARIS(J.lundi, 10));
      await ecrire(x, hugo, 'T05', A_PARIS(J.mardi, 10));
      await ecrire(x, hugo, 'T06', A_PARIS(J.mercredi, 10));
      await ecrire(x, paul, 'T05', A_PARIS(J.mardi, 10));
      await ecrire(x, ines, 'T05', A_PARIS(J.mardi, 10));
      const m4 = await uneManche(x.base, a, marie, J.mardi, 'T04', [hugo]);
      const m5 = await uneManche(x.base, a, marie, J.mercredi, 'T05', [hugo, ines]);
      const m6 = await uneManche(x.base, a, marie, J.jeudi, 'T06', [hugo]);
      assert.equal(await signaler(x, marie, m4.get(hugo.id), A_PARIS(J.mardi, 10)), 'retiree');
      assert.equal(await signaler(x, marie, m5.get(hugo.id), A_PARIS(J.mercredi, 19)), 'retiree');
      await commeJoueur(x.base, hugo.id, (c) => c.query('INSERT INTO ecrite_masquee (joueur_id, auteur_id) VALUES ($1, $2)', [hugo.id, paul.id]));
      tracesDeLaCopie = await compter(x, 'SELECT 1 FROM trace_ecrite');
      dossier = mkdtempSync(join(tmpdir(), 'elenchos-raison-ecrite-copie-'));
      execFileSync('pg_dump', ['--dbname', x.base.url, '--schema', x.base.schema, '--format', 'custom', '--file', copie()]);
      // Après la copie.
      assert.equal(await signaler(x, marie, m6.get(hugo.id), A_PARIS(J.jeudi, 10)), 'retiree');
      assert.equal(await effacerMaPhrase(x, paul, 'T05', A_PARIS(J.mercredi, 20)), 'effacee');
      await ecrire(x, paul, 'T06', A_PARIS(J.mercredi, 10));
      assert.equal(await effacerMaPhrase(x, paul, 'T06', A_PARIS(J.mercredi, 12)), 'effacee');
      noe = await nouveauJoueur(x.base, 'Noe-R3', 'N');
      x.noms.set(noe.id, 'Noe');
      await entrer(x.base, a, await inviter(x.base, a, marie), noe);
      await accepter(x.base, noe, 1, A_PARIS(J.mercredi, 9));
      await ecrire(x, noe, 'T06', A_PARIS(J.mercredi, 10));
      const n6 = await uneManche(x.base, a, paul, J.jeudi, 'T06', [noe]);
      assert.equal(await signaler(x, paul, n6.get(noe.id), A_PARIS(J.jeudi, 10)), 'retiree');
      await commeJoueur(x.base, marie.id, (c) => c.query('INSERT INTO ecrite_masquee (joueur_id, auteur_id) VALUES ($1, $2)', [marie.id, hugo.id]));
      await commeJoueur(x.base, hugo.id, (c) => c.query('DELETE FROM ecrite_masquee'));
      await commeJoueur(x.base, paul.id, (c) => c.query('INSERT INTO ecrites_cachees (joueur_id) VALUES ($1)', [paul.id]));
      await commeJoueur(x.base, noe.id, (c) => c.query('INSERT INTO ecrites_cachees (joueur_id) VALUES ($1)', [noe.id]));
      await toutEffacer(x.base.module('menage'), ines.id, A_PARIS(J.jeudi, 12));
      apres = await etat();
      assert.equal(await compter(x, 'SELECT 1 FROM trace_ecrite'), tracesDeLaCopie + 2, 'les phrases de Paul et de Noé, écrites depuis');
    });
    after(async () => {
      await x.base?.fin();
      if (dossier !== '') rmSync(dossier, { recursive: true, force: true });
    });

    test('lus avant de restaurer : le journal par le propriétaire, ses six lignes ; les choix par le ménage ; aucun module du jeu ne les lit en entier', async () => {
      lus = await lireLeJournalDesRetraits(x.base.module('proprietaire'));
      assert.equal(lus.sorte, 'retraits');
      assert.equal(lus.nombre, 6);
      assert.deepEqual(lus.lignes.map((l) => `${x.noms.get(l.joueur) ?? (l.joueur === hugo.id ? 'Hugo' : l.joueur === paul.id ? 'Paul' : '?')} ${l.texte} ${l.le} ${l.suspension ?? '-'} ${l.par}`).sort(),
        [`Hugo T04 ${J.mardi} ${J.jeudi} lecteur`, `Hugo T05 ${J.mercredi} ${J.jeudi} lecteur`, `Hugo T06 ${J.jeudi} ${J.jeudi} lecteur`,
          `Paul T05 ${J.mercredi} - auteur_apres_revelation`, `Paul T06 ${J.mercredi} - auteur_avant_revelation`, `Noe T06 ${J.jeudi} - lecteur`].sort());
      assert.equal(await issue(commeJoueur(x.base, paul.id, (c) => c.query('SELECT * FROM retrait_ecrite'))), 2, 'Paul, ses lignes');
      assert.equal(await issue(commeJoueur(x.base, marie.id, (c) => c.query('SELECT * FROM retrait_ecrite'))), 0, 'Marie, qui a signalé : rien');
      choix = await lireLesChoixEcrits(x.base.module('menage'));
      assert.equal(choix.sorte, 'choix_ecrits');
      assert.deepEqual(choix.masques, [{ joueur: marie.id, auteur: hugo.id }]);
      assert.deepEqual([...choix.caches].sort(), [paul.id, noe.id].sort());
      assert.equal((await lireLesChoixEcrits(x.base.module('jeu'))).nombre, 0, 'le module du jeu, sans joueur : rien');
    });

    test('la copie restaurée ramène les phrases retirées depuis, et Inès ; la trace d’après la copie est perdue ; un journal retouché est refusé, sans rien changer', async () => {
      await x.base.admin.query(`DROP SCHEMA ${x.base.schema} CASCADE`);
      execFileSync('pg_restore', ['--dbname', x.base.url, '--exit-on-error', copie()]);
      const restauree = await etat();
      assert.ok(restauree.phrases.includes(`${hugo.id}:T06`) && restauree.phrases.includes(`${paul.id}:T05`));
      assert.ok(restauree.phrases.includes(`${ines.id}:T05`), 'Inès revient avec la copie');
      assert.deepEqual(restauree.suspensions, []);
      assert.equal(await compter(x, 'SELECT 1 FROM trace_ecrite'), tracesDeLaCopie, 'la trace d’après la copie ne revient pas');
      // Le rejeu des effacements (restauration.ts) passe d'abord : Inès repart.
      assert.equal((await toutEffacer(x.base.module('menage'), ines.id, A_PARIS('2026-10-24', 9))).joueurEfface, true);
      const menage = x.base.module('menage');
      assert.deepEqual(await verifierLesRetraits(menage, lus), { ok: false, retraitsRevenus: 2 });
      assert.deepEqual(await verifierLesChoixEcritsRejoues(menage, choix), { ok: false, manquants: 2 });
      const avant = await etat();
      const coupe = { ...lus, lignes: lus.lignes.slice(1) };
      await assert.rejects(rejouerLesRetraits(menage, coupe, A_PARIS(J.vendredi, 10)), /coupé/);
      const retouche = { ...lus, lignes: lus.lignes.map((l, i) => (i === 0 ? { ...l, le: '2026-10-01' } : l)) };
      await assert.rejects(rejouerLesRetraits(menage, retouche, A_PARIS(J.vendredi, 10)), /empreinte/);
      await assert.rejects(rejouerLesRetraits(menage, { ...lus, sorte: 'departs' } as unknown as JournalDesRetraits, A_PARIS(J.vendredi, 10)), /échangés/);
      await assert.rejects(rejouerLesRetraits(x.base.module('jeu'), lus, A_PARIS(J.vendredi, 10)));
      await assert.rejects(rejouerLesChoixEcrits(menage, { ...choix, caches: [] }, A_PARIS(J.vendredi, 10)), /coupée/);
      await assert.rejects(rejouerLesChoixEcrits(x.base.module('jeu'), choix, A_PARIS(J.vendredi, 10)));
      assert.deepEqual(await etat(), avant, 'rien n’a changé');
    });

    test('rejoués deux jours plus tard : chaque retrait à sa date, la suspension remise, sans ligne pour ce que la copie n’a pas ; les choix remis ; une seconde fois, rien', async () => {
      const menage = x.base.module('menage');
      assert.deepEqual(await rejouerLesRetraits(menage, lus, A_PARIS('2026-10-24', 10)), { refaits: 4, divergents: 0 });
      assert.deepEqual(await rejouerLesChoixEcrits(menage, choix, A_PARIS('2026-10-24', 10)), { masques: 1, caches: 1, sansJoueur: 1 });
      const fin = await etat();
      const { masques, ...reste } = fin;
      const { masques: masquesAttendus, ...resteAttendu } = attendu();
      assert.deepEqual(reste, resteAttendu);
      // Le masque levé depuis la copie revient avec elle : le seul sens qui protège ; Hugo le lève de nouveau.
      assert.deepEqual(masques, [...masquesAttendus, `${hugo.id}:${paul.id}`].sort());
      assert.deepEqual(await verifierLesRetraits(menage, lus), { ok: true, retraitsRevenus: 0 });
      assert.deepEqual(await verifierLesChoixEcritsRejoues(menage, choix), { ok: true, manquants: 0 });
      // Le total de l'année : la copie en avait deux retraits ; le rejeu remet celui de Hugo et sa suspension. Celui de
      // Noé, né depuis la copie, manque : sa ligne n'est pas rejouée (limite écrite en tête du brouillon).
      const total = async () => Object.fromEntries((await x.base.module('proprietaire').query<{ s: string; n: number }>(
        'SELECT sorte AS s, nombre AS n FROM total_retrait_ecrite WHERE annee = 2026')).rows.map((l) => [l.s, l.n]));
      assert.deepEqual(await total(), { retrait_sur_signalement: 3, suspension: 1 });
      assert.deepEqual(await rejouerLesRetraits(menage, lus, A_PARIS('2026-10-24', 11)), { refaits: 0, divergents: 0 });
      assert.deepEqual(await rejouerLesChoixEcrits(menage, choix, A_PARIS('2026-10-24', 11)), { masques: 0, caches: 0, sansJoueur: 1 });
      assert.deepEqual(await etat(), fin);
      assert.deepEqual(await total(), { retrait_sur_signalement: 3, suspension: 1 }, 'une seconde fois, rien');
    });

    test('une ligne qui dit un autre « qui l’a fait partir », ou un autre jour, que la base : comme au cœur, la phrase part, son retrait s’écrit s’il manque, et rien d’autre ne change (D-169 point 5 ; revue 4, D2 et D4)', async () => {
      const avant = await etat();
      const rejouer = async (joueur: string, texte: string, par: string, le: string = J.mercredi, suspension: string | null = null) =>
        (await enTransaction(x.base.module('menage'), { instant: A_PARIS('2026-10-24', 12) }, (c) => c.query<{ r: string }>(
          'SELECT cloison_rejouer_retrait($1, $2, $3, $4, $5, 30) AS r', [joueur, texte, le, suspension, par]))).rows[0]?.r;
      const total = async () => Object.fromEntries((await x.base.module('proprietaire').query<{ s: string; n: number }>(
        'SELECT sorte AS s, nombre AS n FROM total_retrait_ecrite WHERE annee = 2026')).rows.map((l) => [l.s, l.n]));
      const totalAvant = await total();
      assert.equal(await rejouer(paul.id, 'T05', 'lecteur'), 'divergent');
      assert.equal(await rejouer(hugo.id, 'T04', 'auteur_apres_revelation'), 'divergent');
      assert.equal(await rejouer(paul.id, 'T06', 'lecteur'), 'inchange', 'sans réponse : rien');
      assert.equal(await rejouer(noe.id, 'T06', 'lecteur'), 'inchange', 'sans joueur : rien');
      assert.deepEqual(await etat(), avant);
      assert.deepEqual(await total(), totalAvant, 'rien n’a changé : rien n’est compté');
      // Une phrase écrite depuis la restauration, et une ligne de la base d'une autre origine pour elle : le rejeu de la
      // ligne du fichier efface la phrase et écrit son retrait, qui manquait, comme le cœur (revue 4, D4) ; la ligne de
      // la base et la suspension ne changent pas ; le total compte le motif et le retrait sur signalement.
      await accepter(x.base, marie, 1, A_PARIS('2026-10-24', 9));
      await ecrire(x, marie, 'T06', A_PARIS('2026-10-24', 10));
      await x.base.admin.query("INSERT INTO retrait_ecrite (joueur_id, texte_id, retiree_le, retiree_par) VALUES ($1, 'T06', $2, 'auteur_apres_revelation')",
        [marie.id, '2026-10-24']);
      const ecrite = await etat();
      assert.ok(ecrite.phrases.includes(`${marie.id}:T06`));
      assert.equal(await rejouer(marie.id, 'T06', 'lecteur'), 'divergent');
      const trie = (e: typeof avant) => Object.fromEntries(Object.entries(e).map(([k, v]) => [k, [...v].sort()]));
      let effacee = await etat();
      assert.deepEqual(trie(effacee), trie({ ...ecrite, phrases: ecrite.phrases.filter((k) => k !== `${marie.id}:T06`),
        retraits: [...ecrite.retraits, `${marie.id}:T06:${J.mercredi}:lecteur:false`] }), 'la phrase part, son retrait s’écrit');
      assert.deepEqual(await total(), { ...totalAvant, retrait_sur_signalement: (totalAvant.retrait_sur_signalement ?? 0) + 1,
        journal_divergent: (totalAvant.journal_divergent ?? 0) + 1 });
      assert.equal(await rejouer(marie.id, 'T06', 'lecteur'), 'divergent');
      assert.deepEqual(await etat(), effacee, 'rejouée, rien de plus');
      assert.equal((await total()).journal_divergent, (totalAvant.journal_divergent ?? 0) + 1, 'rejouée, rien de plus compté');
      // Une ligne de même origine, d'un autre jour : la base dit « un lecteur » le 23, le fichier le 21 avec une
      // suspension le 22. Divergente : sans cela, la suspension du 22 sur une ligne du 23 serait refusée, et tout le
      // rejeu avec elle (revue 4, D2).
      const lia = await nouveauJoueur(x.base, 'Lia-R3', 'L');
      await accepter(x.base, lia, 1, A_PARIS('2026-10-24', 9));
      await ecrire(x, lia, 'T06', A_PARIS('2026-10-24', 10));
      await x.base.admin.query("INSERT INTO retrait_ecrite (joueur_id, texte_id, retiree_le, retiree_par) VALUES ($1, 'T06', $2, 'lecteur')",
        [lia.id, J.vendredi]);
      const avecLia = await etat();
      assert.equal(await rejouer(lia.id, 'T06', 'lecteur', J.mercredi, J.jeudi), 'divergent');
      effacee = await etat();
      assert.deepEqual(trie(effacee), trie({ ...avecLia, phrases: avecLia.phrases.filter((k) => k !== `${lia.id}:T06`),
        retraits: [...avecLia.retraits, `${lia.id}:T06:${J.mercredi}:lecteur:false`] }), 'la ligne et la suspension ne changent pas');
      assert.deepEqual(await verifierLesRetraits(x.base.module('menage'), lus), { ok: true, retraitsRevenus: 0 });
      // La copie a la réponse et un retrait d'une autre origine, sans ligne au journal ; le fichier porte une ligne
      // « un lecteur ». Le rejeu écrit la ligne qui manque, comme le cœur, et la vérification passe (revue 5, N1). Le
      // fichier est lu pendant que la ligne est posée à la main, puis la ligne est ôtée de la base.
      const rob = await nouveauJoueur(x.base, 'Rob-R3', 'R');
      await accepter(x.base, rob, 1, A_PARIS('2026-10-24', 9));
      await ecrire(x, rob, 'T06', A_PARIS('2026-10-24', 10));
      await x.base.admin.query(`INSERT INTO raison_ecrite_retiree (joueur_id, texte_id, retiree_le, retiree_par, retrait_vu)
        VALUES ($1, 'T06', '2026-10-24', 'auteur_apres_revelation', true)`, [rob.id]);
      await x.base.admin.query("INSERT INTO retrait_ecrite (joueur_id, texte_id, retiree_le, retiree_par) VALUES ($1, 'T06', $2, 'lecteur')",
        [rob.id, J.mercredi]);
      const avecRob = await lireLeJournalDesRetraits(x.base.module('proprietaire'));
      await x.base.admin.query("DELETE FROM retrait_ecrite WHERE joueur_id = $1", [rob.id]);
      const totalAvantRob = await total();
      assert.deepEqual(await verifierLesRetraits(x.base.module('menage'), avecRob), { ok: false, retraitsRevenus: 1 }, 'avant le rejeu');
      assert.equal(await rejouer(rob.id, 'T06', 'lecteur'), 'divergent');
      assert.equal(await compter(x, 'SELECT 1 FROM raison_ecrite_texte WHERE joueur_id = $1', [rob.id]), 0, 'la phrase est partie');
      assert.deepEqual((await x.base.admin.query(`SELECT j.retiree_le::text AS jle, j.suspension_le AS s, j.retiree_par AS jpar, t.retiree_par AS par
        FROM retrait_ecrite j JOIN raison_ecrite_retiree t USING (joueur_id, texte_id) WHERE j.joueur_id = $1`, [rob.id])).rows
        .map((l: object) => ({ ...l })), [{ jle: J.mercredi, s: null, jpar: 'lecteur', par: 'auteur_apres_revelation' }], 'la ligne écrite, le retrait tel quel');
      assert.deepEqual(await total(), { ...totalAvantRob, journal_divergent: (totalAvantRob.journal_divergent ?? 0) + 1 }, 'le motif seul');
      assert.deepEqual(await verifierLesRetraits(x.base.module('menage'), avecRob), { ok: true, retraitsRevenus: 0 });
      effacee = await etat();
      // Par le programme : la ligne divergente est comptée, par son nombre, et le rejeu continue. La base est retouchée
      // pour l'essai (le retrait de Paul dit « un lecteur »), puis remise.
      await x.base.admin.query('ALTER TABLE raison_ecrite_retiree DISABLE TRIGGER raison_ecrite_retiree_sens_unique');
      await x.base.admin.query("UPDATE raison_ecrite_retiree SET retiree_par = 'lecteur' WHERE joueur_id = $1 AND texte_id = 'T05'", [paul.id]);
      const retouchee = await etat();
      assert.deepEqual(await rejouerLesRetraits(x.base.module('menage'), lus, A_PARIS('2026-10-24', 12)), { refaits: 0, divergents: 1 });
      assert.deepEqual(await etat(), retouchee, 'rien n’a changé : la phrase était déjà partie');
      // Un refus EL067 donne le rang : ici, la durée de suspension hors bornes, refusée dès la première ligne.
      await assert.rejects(rejouerLesRetraits(x.base.module('menage'), lus, A_PARIS('2026-10-24', 12), { seuil: 3, fenetreJours: 90, suspensionJours: 999 }),
        (e: Error) => {
          assert.match(e.message, /la base refuse la ligne 1 sur 6 du journal des retraits/);
          for (const t of [paul.id, hugo.id, 'T04']) assert.ok(!e.message.includes(t));
          return true;
        });
      assert.deepEqual(await etat(), retouchee, 'rien n’a changé');
      // Tout autre refus de la base donne aussi le rang, et son code, sans son message (revue 4, D2) : ici, un refus posé
      // pour l'essai sur l'effacement des phrases, que la première ligne qui a sa réponse atteint.
      await x.base.admin.query(`CREATE FUNCTION essai_refus() RETURNS trigger LANGUAGE plpgsql AS $$
        BEGIN RAISE EXCEPTION USING ERRCODE = '23514', MESSAGE = 'essai ' || current_user; END $$`);
      await x.base.admin.query('CREATE TRIGGER essai_refus BEFORE DELETE ON raison_ecrite_texte FOR EACH STATEMENT EXECUTE FUNCTION essai_refus()');
      const rang = lus.lignes.findIndex((l) => l.joueur === hugo.id || (l.joueur === paul.id && l.texte === 'T05')) + 1;
      await assert.rejects(rejouerLesRetraits(x.base.module('menage'), lus, A_PARIS('2026-10-24', 12)), (e: Error) => {
        assert.equal(e.message, `la base refuse la ligne ${rang} sur 6 du journal des retraits (23514) : rien n’est rejoué`);
        return true;
      });
      await x.base.admin.query('DROP TRIGGER essai_refus ON raison_ecrite_texte');
      await x.base.admin.query('DROP FUNCTION essai_refus()');
      assert.deepEqual(await etat(), retouchee, 'rien n’a changé');
      await x.base.admin.query("UPDATE raison_ecrite_retiree SET retiree_par = 'auteur_apres_revelation' WHERE joueur_id = $1 AND texte_id = 'T05'", [paul.id]);
      await x.base.admin.query('ALTER TABLE raison_ecrite_retiree ENABLE TRIGGER raison_ecrite_retiree_sens_unique');
      assert.deepEqual(await etat(), effacee);
    });
  });
}

// ------------------------------------------------------------------------------------------------------------------
// La garde courte, éteinte (D-157 : la phrase est gardée tant que le compte existe) : allumée, le ménage a un droit et
// une ligne de plus, et efface la phrase à 18h deux jours après son texte, sans toucher à la marque ni à la trace.

describe('La garde courte de la phrase, éteinte : allumée, le ménage l’efface après sa fenêtre (mode « roles »)', () => {
  const x = { noms: new Map<string, string>() } as Ctx;
  before(async () => {
    x.base = await baseAvecLeBrouillon('roles', 'fenetre');
    await contenuPublic(x.base);
  });
  after(async () => { await x.base?.fin(); });

  test('à 18h deux jours plus tard, et pas avant', async () => {
    const hugo = await nouveauJoueur(x.base, 'Hugo-G3', 'H');
    await creerCercle(x.base, hugo, 'Famille-G3'); // un vrai cercle, même seul : la ligne de trace est due
    await x.base.module('proprietaire').query('INSERT INTO regles_ecrite (version, empreinte) VALUES (1, $1)', [empreinteDe('regles-v1')]);
    await accepter(x.base, hugo, 1, A_PARIS(J.lundi, 9));
    await ecrire(x, hugo, 'T04', A_PARIS(J.lundi, 10));
    const menage = (instant: Date) => enTransaction(x.base.module('menage'), { instant },
      (c) => passerLeMenageDeLaRaisonEcrite(c, RETRAITS_PAR_DEFAUT, 'fenetre'));
    assert.equal((await menage(A_PARIS(J.mercredi, 17, 59, 59))).phrasesEchues, 0);
    assert.equal((await menage(A_PARIS(J.mercredi, 18))).phrasesEchues, 1);
    assert.equal(await compter(x, 'SELECT 1 FROM raison_ecrite'), 1, 'la marque reste');
    assert.equal(await compter(x, 'SELECT 1 FROM raison_ecrite_retiree'), 0, 'non retirée');
    assert.equal(await compter(x, 'SELECT 1 FROM trace_ecrite'), 1);
  });
});

// ------------------------------------------------------------------------------------------------------------------
// Le journal de PostgreSQL (revue du lot 3, point 6.5) : aucun chiffré de phrase envoyé par ces tests n'y figure, ni
// la phrase. Il faut lui donner le chemin du journal du serveur d'essai (JOURNAL_DE_POSTGRES) ; sans lui, passé.

test('le journal de PostgreSQL ne garde ni la phrase, ni aucun chiffré de phrase, en hexadécimal', {
  skip: process.env.JOURNAL_DE_POSTGRES === undefined ? 'SAUTÉ : JOURNAL_DE_POSTGRES absent, le journal n’est pas vérifié' : false,
}, () => {
  const journal = readFileSync(process.env.JOURNAL_DE_POSTGRES ?? '', 'utf8');
  // D'abord, c'est bien le journal du serveur de ces tests, et de cette passe : le mot tiré au hasard au début de la
  // suite y est, et les refus et l'avertissement qu'elle a provoqués aussi.
  assert.ok(journal.includes(MOT_DU_JOURNAL), 'le journal donné n’a pas le témoin de cette passe : est-ce celui du serveur de ces tests ?');
  for (const refus of ['raison ecrite : sens unique', 'raison ecrite : sans point de sauvegarde (SAVEPOINT)',
    'raison ecrite : journal des retraits divergent, phrase retiree quand meme']) {
    assert.ok(journal.includes(refus), `le journal donné n’a pas le refus « ${refus} » : est-ce celui du serveur de ces tests ?`);
  }
  assert.ok(CHIFFRES_ENVOYES.length > 0, 'les tests ont bien envoyé des chiffrés');
  assert.ok(!journal.includes('Quillon-Ecrite-7'), 'la phrase');
  for (const c of CHIFFRES_ENVOYES) {
    const hex = c.toString('hex');
    for (const morceau of [hex.slice(0, 64), hex.slice(300, 364), hex.slice(-64)]) assert.ok(!journal.includes(morceau), 'un chiffré de phrase');
  }
});

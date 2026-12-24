// `GET /api/moi/titres` (5.2) et `GET /api/moi/historique` (5.3) : « Moi en entier », lot 6 du jeu entier
// (docs/etape-6/plan-jeu-entier-avant-sortie.md ; CONTRAT.md 2.11 ; src/serveur/routes/moi.ts), sur une base d'essai et
// par le vrai serveur HTTP, dans les deux modes de la base :
// - Mes titres : liste fermée ; ses tempéraments en tête (R9, règle 13), dans l'ordre de Moi ; ses titres et badges
//   semaine par semaine, de la plus récente à la plus ancienne, nommées par leur lundi ; dans une semaine, les cercles
//   dans l'ordre d'arrivée, puis Le Devin, Le Mystère, Le Fidèle, Le Sans-Faute, Le Pas de Côté ; Le Pas de Côté d'un
//   jour de semaine dans sa semaine ; deux fois le même badge la même semaine, écrit une fois ; jamais un total (R7),
//   jamais la surprise de la semaine, jamais le titre d'un autre ; un titre seulement une fois son jour de jeu fini, à
//   18h, la borne du Cercle (jamais un titre écrit d'avance) ; après un départ, plus rien de ce cercle (règle 4 : ses
//   titres restent au cercle, sous « un ancien membre » ; Le Pas de Côté est effacé, D-066) ;
// - l'historique : liste fermée ; ses réponses, les textes du jour du plus récent au plus ancien, puis les trois textes
//   d'entrée, du troisième au premier, sous « Pour commencer · 1er octobre » (E6) ; jamais de phrase du jour, que
//   l'écran ne montre pas (intégration 2) ; « révélé mardi à 18h » seulement une fois révélé ; `corrige` pour un texte
//   sorti des portraits (règle 20) ; une réponse à un texte sans jour (réserve) n'y est pas ;
// - les refus : sans session, en session provisoire ; un compte sans réponse ni titre ; une réponse illisible ;
// - les lectures ne changent rien ; le journal ne dit ni pseudo, ni identifiant, ni nom de cercle, ni titre de texte.
// Textes, joueurs et réponses inventés (lot inventé, jamais le vrai lot).

import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { after, before, describe, test } from 'node:test';
import { enTransaction } from '../../src/base/connexion.ts';
import type { Historique, LigneHistorique, MesTitres } from '../../src/contrat.ts';
import type { ModeRoles } from '../../src/serveur/config.ts';
import { b64url } from '../../src/serveur/crypto.ts';
import { jourDuTexte as quandDuTexte, pourCommencer, reveleA18h, typographier } from '../../src/serveur/phrases.ts';
import { ouvrirSession } from '../../src/serveur/sessions.ts';
import { lotInvente } from '../../outils/lot-invente.ts';
import {
  baseDeTest, CLE_REPONSES_TEST, commeJoueur, creerCercle, empreinteDe, JOURS, MARDI_MIDI, nouveauJoueur, peupler, repondre,
  type BaseDeTest, type Monde,
} from './aides.ts';
import { lecturesSansEffet } from './aides-lectures.ts';
import { serveurDeTest, type ServeurDeTest } from './aides-serveur.ts';

const CLES_TITRES = ['semaines', 'temperaments'];
const CLES_LIGNE = ['corrige', 'position', 'quand', 'revelation', 'texte', 'titre'];
/** Le jeudi 22 octobre 2026 à 19h, heure de Paris : T04 (lundi) et T05 (mardi) sont révélés. */
const JEUDI_19H = new Date('2026-10-22T17:00:00Z');
/** Le dimanche 25 octobre 2026 à 19h, heure de Paris (l'heure d'hiver, depuis la nuit) : les titres de la semaine sont
 *  tombés à 18h. Ils ne se montrent dans Mes titres qu'une fois vus annoncés dans la révélation, ou au 18h suivant (D-115
 *  point 22) : ici, personne n'ouvre sa révélation du dimanche. */
const DIMANCHE_19H = new Date('2026-10-25T18:00:00Z');
/** Le lundi 26 octobre à 18h, heure de Paris : le 18h qui suit celui du dimanche 25, où tout ce qu'il a annoncé est vu. */
const LUNDI_18H = new Date('2026-10-26T17:00:00Z');
/** Les espaces de la typographie (fines, insécables) ramenées à de simples espaces, pour lire les attentes. */
const lu = (s: string | null): string | null => (s === null ? null : s.replace(/[\u00a0\u202f]/g, ' '));

for (const mode of ['roles', 'repli'] as ModeRoles[]) {
  describe(`Moi en entier : Mes titres et l'historique, mode « ${mode} »`, () => {
    let base: BaseDeTest;
    let m: Monde;
    let s: ServeurDeTest;
    const sessionDe = (joueur: string) => enTransaction(base.module('comptes'), {}, (c) =>
      ouvrirSession(c, s.config.secretSession as Buffer, joueur, new Date('2027-04-01T00:00:00Z')));
    const titresDe = async (jeton: string): Promise<MesTitres> => {
      const r = await s.demande('GET', '/api/moi/titres', { jeton });
      assert.equal(r.statut, 200, r.texte);
      const x = r.json.donnees as MesTitres;
      assert.deepEqual(Object.keys(x).sort(), CLES_TITRES, 'liste fermée');
      for (const sem of x.semaines) {
        assert.deepEqual(Object.keys(sem).sort(), ['semaine', 'titres'], 'liste fermée');
        for (const t of sem.titres) assert.deepEqual(Object.keys(t).sort(), ['cercle', 'distinction'], 'liste fermée');
      }
      return x;
    };
    const historiqueDe = async (jeton: string): Promise<LigneHistorique[]> => {
      const r = await s.demande('GET', '/api/moi/historique', { jeton });
      assert.equal(r.statut, 200, r.texte);
      const x = r.json.donnees as Historique;
      assert.deepEqual(Object.keys(x), ['lignes'], 'liste fermée');
      for (const l of x.lignes) assert.deepEqual(Object.keys(l).sort(), CLES_LIGNE, 'liste fermée');
      return [...x.lignes];
    };

    before(async () => {
      base = await baseDeTest(mode);
      m = await peupler(base);
      // Le monde inventé donne à Hugo, le dimanche 25 octobre : Le Devin dans Famille (A), Le Devin et Le Pas de Côté
      // (T05) dans Amis (B), et à Inès Le Fidèle de B, plus la surprise de B. Ici, la semaine d'avant (close le
      // dimanche 18), écrits dans le désordre : dans A, son Sans-Faute, son Mystère et son Fidèle, la surprise de A et
      // Le Devin de Paul ; dans B, deux Pas de Côté, le mercredi 14 et le vendredi 16 ; et un titre de A sous « un ancien
      // membre ».
      await commeJoueur(base, m.marie.id, (c) => c.query(
        `INSERT INTO titre (id, cercle_id, sorte, jour, membre_id, texte_id) VALUES
          ($1, $6, 'sans_faute', '2026-10-18', $7, NULL), ($2, $6, 'mystere', '2026-10-18', $7, NULL),
          ($3, $6, 'fidele', '2026-10-18', $7, NULL), ($4, $6, 'surprise', '2026-10-18', NULL, 'T04'),
          ($5, $6, 'devin', '2026-10-18', $8, NULL), ($9, $6, 'fidele', '2026-10-11', NULL, NULL)`,
        [randomUUID(), randomUUID(), randomUUID(), randomUUID(), randomUUID(), m.a.id, m.a.membres.get(m.hugo.id),
          m.a.membres.get(m.paul.id), randomUUID()]));
      await commeJoueur(base, m.lea.id, (c) => c.query(
        `INSERT INTO titre (id, cercle_id, sorte, jour, membre_id, texte_id) VALUES
          ($1, $3, 'pas_de_cote', '2026-10-14', $4, 'T04'), ($2, $3, 'pas_de_cote', '2026-10-16', $4, 'T05')`,
        [randomUUID(), randomUUID(), m.b.id, m.b.membres.get(m.hugo.id)]));
      s = await serveurDeTest(base, new Date(MARDI_MIDI), { CLE_REPONSES: b64url(CLE_REPONSES_TEST) });
    });
    after(async () => {
      await s?.fin();
      await base?.fin();
    });

    test('Mes titres de Hugo : ses tempéraments en tête, puis deux semaines, la plus récente d’abord, sans total', async () => {
      // Le dimanche à 19h, la semaine du 19 octobre n'est pas encore vue annoncée : pas encore là ; les tempéraments, qui
      // ne s'annoncent pas, si.
      s.horloge.regler(DIMANCHE_19H);
      const dimanche = await titresDe(await sessionDe(m.hugo.id));
      assert.deepEqual(dimanche.semaines.map((w) => lu(w.semaine)), ['Semaine du 12 octobre'], 'pas encore vue annoncée');
      assert.deepEqual(dimanche.temperaments, [{ temperament: 'original', cercle: m.b.intitule }, { temperament: 'mesure', cercle: null }]);
      s.horloge.regler(LUNDI_18H);
      const x = await titresDe(await sessionDe(m.hugo.id));
      assert.deepEqual(x.temperaments, [{ temperament: 'original', cercle: m.b.intitule }, { temperament: 'mesure', cercle: null }]);
      assert.deepEqual(x.semaines.map((w) => ({ semaine: lu(w.semaine), titres: w.titres })), [
        // La semaine du dimanche 25 : A d'abord (il y est arrivé avant B), puis Le Devin et Le Pas de Côté de B.
        { semaine: 'Semaine du 19 octobre', titres: [
          { distinction: 'devin', cercle: m.a.intitule }, { distinction: 'devin', cercle: m.b.intitule },
          { distinction: 'pas_de_cote', cercle: m.b.intitule }] },
        // La semaine du dimanche 18 : dans A, dans l'ordre des titres puis des badges ; dans B, Le Pas de Côté du mercredi
        // et celui du vendredi, écrits une fois. Ni la surprise, ni Le Devin de Paul, ni le titre d'un ancien membre.
        { semaine: 'Semaine du 12 octobre', titres: [
          { distinction: 'mystere', cercle: m.a.intitule }, { distinction: 'fidele', cercle: m.a.intitule },
          { distinction: 'sans_faute', cercle: m.a.intitule }, { distinction: 'pas_de_cote', cercle: m.b.intitule }] },
      ]);
      // Aucun nombre, hors du jour qui nomme la semaine et des noms de cercles inventés : aucun total (R7).
      const sansNoms = JSON.stringify(x).replaceAll(m.a.intitule, '').replaceAll(m.b.intitule, '').replace(/Semaine du \d+/g, '');
      assert.ok(!/\d/.test(sansNoms), sansNoms);
    });

    test('Mes titres : ceux de chacun seulement ; Léa, Le Pont de son cercle et aucun titre ; Inès, son Fidèle', async () => {
      s.horloge.regler(LUNDI_18H);
      const lea = await titresDe(await sessionDe(m.lea.id));
      assert.deepEqual(lea, { temperaments: [{ temperament: 'pont', cercle: m.b.intitule }], semaines: [] });
      const ines = await titresDe(await sessionDe(m.ines.id));
      assert.deepEqual(ines.temperaments, []);
      assert.deepEqual(ines.semaines.map((w) => [lu(w.semaine), w.titres]), [['Semaine du 19 octobre', [{ distinction: 'fidele', cercle: m.b.intitule }]]]);
      const paul = await titresDe(await sessionDe(m.paul.id));
      assert.deepEqual(paul.semaines.map((w) => w.titres), [[{ distinction: 'devin', cercle: m.a.intitule }]]);
    });

    test('après un départ (règle 4) : plus rien de ce cercle dans Mes titres ; Le Devin reste au cercle, Le Pas de Côté part', async () => {
      s.horloge.regler(LUNDI_18H);
      const remi = await nouveauJoueur(base, `Remi-E6Q2-${mode}`, 'R');
      const club = await creerCercle(base, remi, `Club-E6Q2-${mode}`);
      await commeJoueur(base, remi.id, (c) => c.query(
        `INSERT INTO titre (id, cercle_id, sorte, jour, membre_id, texte_id) VALUES
          ($1, $3, 'devin', $5, $4, NULL), ($2, $3, 'pas_de_cote', $5, $4, 'T04')`,
        [randomUUID(), randomUUID(), club.id, club.membres.get(remi.id), JOURS.dimanche]));
      const jeton = await sessionDe(remi.id);
      assert.deepEqual((await titresDe(jeton)).semaines.map((w) => w.titres.map((t) => t.distinction)), [['devin', 'pas_de_cote']]);
      // Il quitte son cercle (la base fait ce que « Quitter » fera : migration 0002, `membre_avant_depart`).
      await base.admin.query(`DELETE FROM ${base.schema}.membre WHERE id = $1`, [club.membres.get(remi.id)]);
      assert.deepEqual((await titresDe(jeton)).semaines, []);
      const restent = await base.admin.query<{ sorte: string; membre: string | null }>(
        `SELECT sorte, membre_id AS membre FROM ${base.schema}.titre WHERE cercle_id = $1`, [club.id]);
      assert.deepEqual(restent.rows, [{ sorte: 'devin', membre: null }], 'Le Devin reste, sous « un ancien membre »');
    });

    test('Mes titres, avant l’heure : un titre ne se montre qu’une fois son jour de jeu fini, à 18h, et vu annoncé, ou au 18h suivant ; jamais un titre daté de demain', async () => {
      // Écrit d'avance (par erreur, ou par un travail en avance) : Le Devin de Hugo dans A, daté du dimanche 1er novembre.
      await commeJoueur(base, m.marie.id, (c) => c.query(
        `INSERT INTO titre (id, cercle_id, sorte, jour, membre_id, texte_id) VALUES ($1, $2, 'devin', '2026-11-01', $3, NULL)`,
        [randomUUID(), m.a.id, m.a.membres.get(m.hugo.id)]));
      const jeton = await sessionDe(m.hugo.id);
      const semaines = async () => (await titresDe(jeton)).semaines.map((w) => lu(w.semaine));
      try {
        // Le mardi à midi : la semaine close le dimanche 18 seulement ; celle du 25 n'est pas tombée.
        s.horloge.regler(new Date(MARDI_MIDI));
        assert.deepEqual(await semaines(), ['Semaine du 12 octobre']);
        // Le dimanche 25, une seconde avant 18h (heure d'hiver : 17h UTC), puis à 18h pile : le jour de jeu est fini, mais
        // Hugo n'a pas ouvert sa révélation : ils se montrent au 18h suivant, lundi.
        s.horloge.regler(new Date('2026-10-25T16:59:59Z'));
        assert.deepEqual(await semaines(), ['Semaine du 12 octobre']);
        s.horloge.regler(new Date('2026-10-25T17:00:00Z'));
        assert.deepEqual(await semaines(), ['Semaine du 12 octobre'], 'pas encore vus annoncés');
        s.horloge.regler(new Date('2026-10-26T16:59:59Z'));
        assert.deepEqual(await semaines(), ['Semaine du 12 octobre']);
        s.horloge.regler(new Date('2026-10-26T17:00:00Z'));
        assert.deepEqual(await semaines(), ['Semaine du 19 octobre', 'Semaine du 12 octobre'], 'au 18h suivant');
        // Le titre du 1er novembre ne se montre pas avant ce dimanche-là, à 18h ; ni avant le 18h suivant, sans annonce.
        s.horloge.regler(new Date('2026-11-01T16:59:59Z'));
        assert.deepEqual(await semaines(), ['Semaine du 19 octobre', 'Semaine du 12 octobre']);
        s.horloge.regler(new Date('2026-11-01T17:00:00Z'));
        assert.deepEqual(await semaines(), ['Semaine du 19 octobre', 'Semaine du 12 octobre']);
        s.horloge.regler(new Date('2026-11-02T17:00:00Z'));
        assert.deepEqual(await semaines(), ['Semaine du 26 octobre', 'Semaine du 19 octobre', 'Semaine du 12 octobre']);
      } finally {
        await base.admin.query(`DELETE FROM ${base.schema}.titre WHERE jour = '2026-11-01'`);
        s.horloge.regler(new Date(MARDI_MIDI));
      }
    });

    test('l’historique de Hugo, le mardi à midi : ses deux textes du jour, puis ses trois textes d’entrée ; rien de révélé', async () => {
      s.horloge.regler(new Date(MARDI_MIDI));
      const lignes = await historiqueDe(await sessionDe(m.hugo.id));
      assert.deepEqual(lignes.map((l) => [l.texte, lu(l.quand), l.revelation]), [
        ['T05', 'Mardi 20 octobre', null], ['T04', 'Lundi 19 octobre', null],
        ['T03', 'Pour commencer · 1er octobre', null], ['T02', 'Pour commencer · 1er octobre', null], ['T01', 'Pour commencer · 1er octobre', null],
      ]);
      // La même typographie que la fiche (pourCommencer, phrases.ts).
      assert.equal(lignes[2]?.quand, pourCommencer('2026-10-01'));
      assert.equal(lignes[0]?.quand, quandDuTexte(JOURS.mardi));
    });

    test('l’historique de Hugo, le jeudi soir : révélés, sans phrase du jour ; les textes d’entrée au bout', async () => {
      s.horloge.regler(JEUDI_19H);
      try {
        const lignes = await historiqueDe(await sessionDe(m.hugo.id));
        const r4 = m.positions[`${m.hugo.pseudo}:T04`];
        const r5 = m.positions[`${m.hugo.pseudo}:T05`];
        assert.deepEqual(lignes, [
          { texte: 'T05', quand: quandDuTexte(JOURS.mardi), titre: typographier('Texte T05'), position: r5?.position,
            revelation: reveleA18h(JOURS.mardi), corrige: false },
          { texte: 'T04', quand: quandDuTexte(JOURS.lundi), titre: typographier('Texte T04'), position: r4?.position,
            revelation: reveleA18h(JOURS.lundi), corrige: false },
          ...(['T03', 'T02', 'T01'] as const).map((texte) => ({
            texte, quand: pourCommencer('2026-10-01'), titre: typographier(`Texte ${texte}`), position: 3, revelation: null,
            corrige: false,
          })),
        ]);
        // Le texte du lundi se révèle le mardi à 18h, celui du mardi le mercredi (CONTRAT.md, partie 3 ; maquette 5.3).
        assert.deepEqual(lignes.slice(0, 2).map((l) => lu(l.revelation)), ['révélé mercredi à 18h', 'révélé mardi à 18h']);
      } finally {
        s.horloge.regler(new Date(MARDI_MIDI));
      }
    });

    test('le soir de la révélation : 17h59 pas encore, 18h00 révélé', async () => {
      const jeton = await sessionDe(m.marie.id);
      s.horloge.regler(new Date('2026-10-20T15:59:59Z'));
      try {
        assert.equal((await historiqueDe(jeton)).find((l) => l.texte === 'T04')?.revelation, null);
        s.horloge.regler(new Date('2026-10-20T16:00:00Z'));
        assert.equal(lu((await historiqueDe(jeton)).find((l) => l.texte === 'T04')?.revelation ?? null), 'révélé mardi à 18h');
      } finally {
        s.horloge.regler(new Date(MARDI_MIDI));
      }
    });

    test('un texte sorti des portraits (règle 20) : `corrige` sur sa ligne seulement, sa réponse reste', async () => {
      const jeton = await sessionDe(m.paul.id);
      assert.ok((await historiqueDe(jeton)).every((l) => !l.corrige));
      await base.module('proprietaire').query("UPDATE texte SET retire_des_portraits_le = '2026-10-21' WHERE id = 'T04'");
      try {
        const lignes = await historiqueDe(jeton);
        assert.deepEqual(lignes.map((l) => [l.texte, l.corrige]), [['T05', false], ['T04', true], ['T03', false], ['T02', false], ['T01', false]]);
        assert.equal(lignes[1]?.position, m.positions[`${m.paul.pseudo}:T04`]?.position, 'sa réponse reste');
      } finally {
        await base.module('proprietaire').query("UPDATE texte SET retire_des_portraits_le = NULL WHERE id = 'T04'");
      }
    });

    test('une réponse à un texte de réserve, sans jour (un cas qui n’arrive pas en jeu) : pas dans l’historique', async () => {
      const lot = lotInvente({ jours: 7, reserves: 0 });
      const t = lot.textes.find((x) => x.id === 'T07');
      assert.ok(t);
      const { id: _i, role: _r, tension: _t, sens: _s, empreinte: _e, erratum: _er, ...contenu } = t;
      await base.module('proprietaire').query(
        "INSERT INTO texte (id, role, tension, sens, contenu, empreinte) VALUES ('T07', 'reserve', 'S', 0, $1, $2) ON CONFLICT DO NOTHING",
        [JSON.stringify({ ...contenu, titre: 'Texte T07', ordreRaisons: ['r1', 'r2', 'r3', 'r4'] }), empreinteDe('T07')]);
      const sam = await nouveauJoueur(base, `Sam-E6Q2-${mode}`, 'S');
      await commeJoueur(base, sam.id, async (c) => {
        await repondre(c, sam, 'T01', { position: 2, raison: 0 }, 'entree');
        await repondre(c, sam, 'T07', { position: 4, raison: 0 }, 'jour');
      });
      assert.deepEqual((await historiqueDe(await sessionDe(sam.id))).map((l) => l.texte), ['T01']);
    });

    test('un compte sans réponse ni titre : un historique vide, des titres vides', async () => {
      const ugo = await nouveauJoueur(base, `Ugo-E6Q2-${mode}`, 'U');
      const jeton = await sessionDe(ugo.id);
      assert.deepEqual(await historiqueDe(jeton), []);
      assert.deepEqual(await titresDe(jeton), { temperaments: [], semaines: [] });
    });

    test('sans session : non_connecte ; en session provisoire : etape_incorrecte, pour les deux routes', async () => {
      const provisoire = randomUUID();
      await commeJoueur(base, provisoire, (c) => c.query("INSERT INTO joueur (id, etat, cree_le) VALUES ($1, 'provisoire', now())", [provisoire]));
      const jp = await sessionDe(provisoire);
      for (const chemin of ['/api/moi/titres', '/api/moi/historique']) {
        const sans = await s.demande('GET', chemin);
        assert.deepEqual([sans.statut, sans.json.erreur], [401, 'non_connecte'], chemin);
        const r = await s.demande('GET', chemin, { jeton: jp });
        assert.deepEqual([r.statut, r.json.erreur], [409, 'etape_incorrecte'], chemin);
      }
    });

    test('une réponse illisible : `erreur_serveur`, et le journal ne dit ni pseudo, ni identifiant', async () => {
      const vic = await nouveauJoueur(base, `Vic-E6Q2-${mode}`, 'V');
      await commeJoueur(base, vic.id, (c) => repondre(c, vic, 'T04', { position: 2, raison: 0 }, 'jour'));
      const abime = await base.admin.query(`UPDATE ${base.schema}.reponse SET chiffre = $2 WHERE joueur_id = $1`, [vic.id, Buffer.alloc(31, 7)]);
      assert.equal(abime.rowCount, 1);
      const avant = s.journal.length;
      const r = await s.demande('GET', '/api/moi/historique', { jeton: await sessionDe(vic.id) });
      assert.deepEqual([r.statut, r.json.erreur], [500, 'erreur_serveur']);
      const ecrit = s.journal.slice(avant).join('');
      assert.ok(ecrit.length > 0, 'l’erreur est écrite');
      for (const v of [vic.pseudo, vic.id]) assert.ok(!ecrit.includes(v), v);
    });

    test('les lectures ne changent rien ; le journal ne dit ni pseudo, ni identifiant, ni nom de cercle, ni titre de texte', async () => {
      const jetons = await Promise.all([m.hugo.id, m.lea.id, m.marie.id].map(sessionDe));
      const statuts = await lecturesSansEffet(s, base, jetons.flatMap((jeton) => [
        ['GET', '/api/moi/titres', { jeton }] as const, ['GET', '/api/moi/historique', { jeton }] as const]));
      assert.ok(statuts.every((x) => x === 200));
      const tout = s.journal.join('');
      for (const v of [m.hugo.pseudo, m.hugo.id, m.a.intitule, m.b.intitule, 'Texte T04']) assert.ok(!tout.includes(v), v);
    });
  });
}

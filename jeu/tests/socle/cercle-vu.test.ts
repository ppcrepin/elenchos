// Le cercle vu (lot 4 du jeu entier ; CONTRAT.md, 2.6 et 2.10 ; src/serveur/routes/cercles.ts et routes/proche.ts),
// sur une base d'essai et par le vrai serveur HTTP, dans les deux modes de la base :
// - Le Cercle (4.2) : les huit barres « Où chacun se place », d'après le portrait que voit le cercle (règle 19, lecture A),
//   celui du joueur compris ; sous les visages, les titres et badges de la semaine, puis les tempéraments (règle 13) :
//   ceux de ce cercle et de la personne, jamais ceux d'un autre cercle ni d'un dimanche dont le 18h n'est pas passé ;
//   ce que la révélation annonce (un titre, un badge, une surprise du soir, la semaine tout juste close), une fois vu
//   annoncé, ou au 18h suivant (D-115 point 22 ; les deux sens sont dans tests/socle/badges.test.ts, « vu annoncé,
//   branché ») ;
// - les titres passés (5.5) : semaine close par semaine close, titulaires présents et anciens membres (règle 4, D-045
//   point 2), Le Pas de Côté d'un partant effacé (D-066), ni surprise, ni total (R7) ;
// - l'écran d'un proche (4.3) : ses distinctions, les huit paires de curseurs (les nets à deux d'abord), ses surprises
//   de la plus récente à la plus ancienne, après la redistribution entre cartes identiques (R4), « un ancien membre »
//   quand la personne désignée est partie ; ni une manche pas encore révélée, ni celle d'un autre devineur ; son propre
//   visage répond `introuvable` (il ouvre Moi, E3) ;
// - la ligne rouge (CONTRAT.md, 1.2 et 1.4) : les réponses inversées (ce que les proches reçoivent avant 18h ne bouge pas
//   d'un octet, quels que soient les avis de Marie aux textes pas encore révélés), puis 18h, où tout bouge ; de même
//   après 18h et le lendemain, un dimanche, et quand celui qui regarde a, ce jour, une manche avec la carte de Marie
//   (les cas A, B et C de la revue du lot 4, repris ici) ; le traceur
//   (rien d'un autre cercle, aucun identifiant de joueur) ; les refus ; un invité lié, pas encore entré, ne reçoit rien du
//   cercle vu, alors que la base lui laisse lire la place de celle qui l'invite (revue du lot 1, constat 5) ; les
//   lectures ne changent rien ; listes fermées.
// Textes, joueurs et réponses inventés (lot inventé, jamais le vrai lot).
//
// Le décor, jour de jeu du jeudi 19 novembre 2026 :
// - « Famille » : Marie, Paul, Hugo, Inès ; Yann et Xavier y étaient, et sont partis après 18h. « Amis » : Léa, Hugo, Zoé
//   (le traceur : Marie n'y est pas). Nina a ouvert hier le lien d'invitation de Marie, sans être encore entrée ;
// - vingt-trois textes de la tension L, T07 à T29, un par jour du 31 octobre au dimanche 22 novembre ; toutes leurs
//   raisons sont hors tension, pour que chaque réponse non neutre pèse 1/2 (règle 17). Pendant le jour du 19, le cercle
//   voit les textes jusqu'au 17 (T24) ; T25 (le 18) est fermé, deviné ce jour, révélé à 18h ; T26 (le 19) est ouvert.
//   T27 à T29 (du 20 au dimanche 22) ne servent qu'aux cas A et B ;
// - Paul : « Tout à fait d'accord » de T07 à T25 (sens 0 : vers le pôle 0) ; Inès : « Pas du tout d'accord » de T07 à
//   T24 (vers le pôle 1) ; Marie : comme Paul de T07 à T21, puis T25 et T26 ; Hugo : T22 comme Paul, T23 « Plutôt pas ».

import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { after, before, describe, test } from 'node:test';
import { enTransaction } from '../../src/base/connexion.ts';
import type { CodeTension } from '../../src/contrat.ts';
import type { ModeRoles } from '../../src/serveur/config.ts';
import { b64url, chiffrerReponse } from '../../src/serveur/crypto.ts';
import { ajouterJours, instantParis } from '../../src/serveur/horloge.ts';
import { typographier } from '../../src/serveur/phrases.ts';
import { membresDuCercle, sousLesVisages, titresPassesDuCercle } from '../../src/serveur/routes/cercles.ts';
import type { VuALaDemande } from '../../src/serveur/routes/revelation.ts';
import { ouvrirSession } from '../../src/serveur/sessions.ts';
import { temperamentsDeLaPersonne } from '../../src/serveur/temperaments.ts';
import { lotInvente } from '../../outils/lot-invente.ts';
import { baseDeTest, CLE_REPONSES_TEST, contenuPublic, empreinteDe, nouveauJoueur, type BaseDeTest, type Joueur } from './aides.ts';
import { lecturesSansEffet, type Demande } from './aides-lectures.ts';
import { serveurDeTest, type ServeurDeTest } from './aides-serveur.ts';

const A_PARIS = (jour: string, h: number, m = 0, s = 0) => new Date(instantParis(jour, h, m).getTime() + s * 1000);
const JEUDI_10H = A_PARIS('2026-11-19', 10);
const ORDRE: readonly CodeTension[] = ['S', 'EM', 'SR', 'P', 'T', 'SO', 'EP', 'L'];
const CLES_CERCLE = ['bandeau', 'barres', 'cercle', 'complet', 'lance', 'membres', 'surpriseSemaine', 'titresPasses'];
const CLES_BARRE = ['flous', 'nets', 'tension'];
const CLES_PROCHE = ['cercle', 'curseurs', 'distinctions', 'surprises', 'visage'];
const CLES_CURSEUR = ['centre', 'largeur', 'net', 'tension'];
const CLES_SURPRISE = ['reponse', 'texte', 'tuPensais'];
const CLES_LIGNE = ['anciensMembres', 'distinction', 'titulaires'];

/** T07 à T29 : un texte de la tension L par jour, du samedi 31 octobre au dimanche 22 novembre. */
const T = (n: number) => `T${String(n).padStart(2, '0')}`;
const SERIE = Array.from({ length: 23 }, (_, k) => ({ id: T(k + 7), jour: ajouterJours('2026-10-31', k) }));

type Nom = 'Marie' | 'Paul' | 'Hugo' | 'Ines' | 'Yann' | 'Xavier' | 'Lea' | 'Zoe' | 'Nina';
type R = { position: 1 | 2 | 3 | 4 | 5; raison: 0 | 1 | 2 | 3 | 4 };
const TF: R = { position: 5, raison: 0 };
const TD: R = { position: 1, raison: 0 };
const NEUTRE: R = { position: 3, raison: 0 };

for (const mode of ['roles', 'repli'] as ModeRoles[]) {
  describe(`le cercle vu (lot 4), mode « ${mode} »`, () => {
    let base: BaseDeTest;
    let s: ServeurDeTest;
    const J = {} as Record<Nom, Joueur>;
    const jeton = {} as Record<Nom, string>;
    /** Le membre de chacun dans « Famille » (F) et dans « Amis » (A). */
    const F = {} as Record<Nom, string>;
    const A = {} as Record<'Lea' | 'Hugo' | 'Zoe', string>;
    const FAMILLE = randomUUID();
    const AMIS = randomUUID();

    const poser = (joueur: Joueur, texte: string, r: R, moment: 'entree' | 'jour' = 'jour') => base.admin.query(
      'INSERT INTO reponse (joueur_id, texte_id, moment, chiffre, consentement_id) VALUES ($1, $2, $3, $4, $5)',
      [joueur.id, texte, moment, chiffrerReponse(CLE_REPONSES_TEST, joueur.id, texte, r), joueur.consentement]);
    /** Change l'avis de Marie (ou de qui l'on veut) à un texte du jour ; null : aucune réponse. */
    const changer = (nom: Nom, texte: string, r: R | null) => r === null
      ? base.admin.query('DELETE FROM reponse WHERE joueur_id = $1 AND texte_id = $2', [J[nom].id, texte])
      : base.admin.query(`INSERT INTO reponse (joueur_id, texte_id, moment, chiffre, consentement_id) VALUES ($1, $2, 'jour', $3, $4)
          ON CONFLICT (joueur_id, texte_id) DO UPDATE SET chiffre = excluded.chiffre`,
      [J[nom].id, texte, chiffrerReponse(CLE_REPONSES_TEST, J[nom].id, texte, r), J[nom].consentement]);
    const placer = async (cercle: string, nom: Nom, i: number) => ((await base.admin.query<{ id: string }>(
      `INSERT INTO membre (id, cercle_id, joueur_id, rond, createur, arrive_le) VALUES (gen_random_uuid(), $1, $2, $3, $4, $5) RETURNING id`,
      [cercle, J[nom].id, J[nom].rond, i === 0, new Date(Date.UTC(2026, 9, 5, 8, 0, i))])).rows[0] as { id: string }).id;
    const titre = (cercle: string, sorte: string, jour: string, membre: string | null, texte: string | null = null) => base.admin.query(
      'INSERT INTO titre (id, cercle_id, sorte, jour, membre_id, texte_id) VALUES ($1, $2, $3, $4, $5, $6)',
      [randomUUID(), cercle, sorte, jour, membre, texte]);
    /** Une manche validée, une manche du jour d devinant le texte du jour d − 1 (révélée à la fin du jour d), et ses
     *  cartes : [auteur, visage posé, verdict écrit au geste]. */
    const mancheDe = async (cercle: string, devineur: string, jour: string, texte: string, cartes: [string, string | null, string][]) => {
      const id = randomUUID();
      await base.admin.query('INSERT INTO manche (id, cercle_id, devineur_membre_id, jour, texte_id, validee) VALUES ($1, $2, $3, $4, $5, true)',
        [id, cercle, devineur, jour, texte]);
      for (const [i, [auteur, visage, verdict]] of cartes.entries()) {
        await base.admin.query(`INSERT INTO carte (id, manche_id, cercle_id, ordre, auteur_membre_id, qui_et_pourquoi, visage_membre_id, verdict)
          VALUES ($1, $2, $3, $4, $5, false, $6, $7)`, [randomUUID(), id, cercle, i + 1, auteur, visage, verdict]);
      }
    };
    const visage = (nom: 'Marie' | 'Paul' | 'Hugo' | 'Ines') => ({ id: F[nom], pseudo: J[nom].pseudo, rond: J[nom].rond });

    const demande = (nom: Nom, chemin: string, corps: unknown) => s.demande('POST', chemin, { jeton: jeton[nom], corps });
    const lire = async (nom: Nom, chemin: string, corps: unknown) => {
      const r = await demande(nom, chemin, corps);
      assert.equal(r.statut, 200, `${nom} ${chemin} ${r.texte}`);
      return r.json.donnees;
    };
    const cercleDe = async (nom: Nom, cercle = FAMILLE) => {
      const c = await lire(nom, '/api/cercle/voir', { cercle });
      assert.deepEqual(Object.keys(c).sort(), CLES_CERCLE, 'liste fermée');
      assert.deepEqual(c.barres.map((b: { tension: string }) => b.tension), ORDRE, 'les huit barres, dans l’ordre des tensions');
      for (const b of c.barres) {
        assert.deepEqual(Object.keys(b).sort(), CLES_BARRE, 'liste fermée');
        for (const n of b.nets) assert.deepEqual(Object.keys(n).sort(), ['centre', 'membre'], 'liste fermée');
      }
      return c;
    };
    const procheDe = async (nom: Nom, membre: string, cercle = FAMILLE) => {
      const p = await lire(nom, '/api/proche', { cercle, membre });
      assert.deepEqual(Object.keys(p).sort(), CLES_PROCHE, 'liste fermée');
      assert.deepEqual(Object.keys(p.visage).sort(), ['id', 'pseudo', 'rond']);
      assert.equal(p.curseurs.length, 8, 'toujours les huit paires');
      for (const x of p.curseurs) {
        assert.deepEqual(Object.keys(x).sort(), ['lui', 'toi'], 'liste fermée');
        assert.deepEqual(Object.keys(x.toi).sort(), CLES_CURSEUR, 'liste fermée');
        assert.deepEqual(Object.keys(x.lui).sort(), CLES_CURSEUR, 'liste fermée');
        assert.equal(x.toi.tension, x.lui.tension);
      }
      assert.deepEqual([...p.curseurs.map((x: { toi: { tension: string } }) => x.toi.tension)].sort(), [...ORDRE].sort());
      for (const x of p.surprises) {
        assert.deepEqual(Object.keys(x).sort(), CLES_SURPRISE, 'liste fermée');
        assert.deepEqual(Object.keys(x.texte).sort(), ['id', 'titre']);
        assert.deepEqual(Object.keys(x.reponse).sort(), ['position', 'raison']);
      }
      return p;
    };
    const titresDe = async (nom: Nom, cercle = FAMILLE) => {
      const t = await lire(nom, '/api/cercle/titres', { cercle });
      assert.deepEqual(Object.keys(t).sort(), ['cercle', 'semaines'], 'liste fermée');
      for (const w of t.semaines) {
        assert.deepEqual(Object.keys(w).sort(), ['lignes', 'semaine'], 'liste fermée');
        for (const l of w.lignes) assert.deepEqual(Object.keys(l).sort(), CLES_LIGNE, 'liste fermée');
      }
      return t;
    };
    /** Le travail donné, l'horloge du serveur réglée à cet instant ; puis l'horloge revient. */
    const a = async <X>(quand: Date, f: () => Promise<X>): Promise<X> => {
      const avant = s.horloge.maintenant();
      s.horloge.regler(quand);
      try { return await f(); } finally { s.horloge.regler(avant); }
    };
    /** Vu annoncé (D-115 point 22) : la marque de sa révélation, posée comme l'application la pose, à cet instant (l'étape
     *  vue, ou « fin ») ; puis oubliée. */
    const marquer = (nom: Nom, quand: Date, etape: string) => a(quand, async () => {
      const r = await demande(nom, '/api/revelation/etape', { etape });
      assert.deepEqual([r.statut, r.json.donnees], [200, { note: true }], r.texte);
    });
    const oublierLaMarque = (nom: Nom, jour: string) =>
      base.admin.query('DELETE FROM reprise_revelation WHERE joueur_id = $1 AND jour = $2', [J[nom].id, jour]);

    before(async () => {
      base = await baseDeTest(mode);
      await contenuPublic(base);
      const lot = lotInvente({ jours: 26, reserves: 0 });
      for (const { id, jour } of SERIE) {
        const t = lot.textes.find((x) => x.id === id);
        if (!t) throw new Error(`lot inventé : ${id} manque`);
        const { id: _i, role: _r, tension: _t, sens: _s, empreinte: _e, erratum: _er, ...contenu } = t;
        const raisons = contenu.raisons.map((r) => ({ ...r, pole: 'aucun' }));
        await base.module('proprietaire').query(
          "INSERT INTO texte (id, role, tension, sens, contenu, empreinte) VALUES ($1, 'jour', 'L', 0, $2, $3)",
          [id, JSON.stringify({ ...contenu, raisons, titre: `Texte ${id}`, ordreRaisons: ['r1', 'r2', 'r3', 'r4'] }), empreinteDe(id)]);
        await base.module('proprietaire').query('INSERT INTO calendrier (jour, texte_id) VALUES ($1, $2)', [jour, id]);
      }
      for (const [nom, pseudo, rond] of [['Marie', 'Marie-FAM4', 'M'], ['Paul', 'Paul-FAM4', 'P'], ['Hugo', 'Hugo-DEUX4', 'H'],
        ['Ines', 'Ines-FAM4', 'I'], ['Yann', 'Yann-FAM4', 'Y'], ['Xavier', 'Xavier-FAM4', 'X'], ['Lea', 'Lea-TRACE4', 'L'],
        ['Zoe', 'Zoe-TRACE4', 'Z'], ['Nina', 'Nina-INV4', 'N']] as const) {
        J[nom] = await nouveauJoueur(base, pseudo, rond);
      }
      await base.admin.query(`INSERT INTO cercle (id, intitule, entree_1, entree_2, entree_3) VALUES
        ($1, 'Famille-FAM4', 'T01', 'T02', 'T03'), ($2, 'Amis-TRACE4', 'T01', 'T02', 'T03')`, [FAMILLE, AMIS]);
      for (const [i, nom] of (['Marie', 'Paul', 'Hugo', 'Ines', 'Yann', 'Xavier'] as const).entries()) F[nom] = await placer(FAMILLE, nom, i);
      for (const [i, nom] of (['Lea', 'Hugo', 'Zoe'] as const).entries()) A[nom] = await placer(AMIS, nom, i);

      // Les réponses (voir l'en-tête) ; l'entrée, Neutre partout (poids nul).
      for (const nom of Object.keys(J) as Nom[]) {
        for (const t of ['T01', 'T02', 'T03']) await poser(J[nom], t, { position: 3, raison: 1 }, 'entree');
      }
      for (let n = 7; n <= 25; n++) await poser(J.Paul, T(n), n === 23 ? { position: 5, raison: 2 } : TF);
      for (let n = 7; n <= 24; n++) await poser(J.Ines, T(n), TD);
      for (let n = 7; n <= 21; n++) await poser(J.Marie, T(n), TF);
      await poser(J.Marie, T(25), TF);
      await poser(J.Marie, T(26), TF);
      await poser(J.Hugo, T(22), TF);
      await poser(J.Hugo, T(23), { position: 2, raison: 0 });
      await poser(J.Lea, T(23), { position: 4, raison: 0 });

      // Les manches de Marie dans « Famille ».
      // Le 15 (T21) : sur la carte de Paul, Marie a posé Yann, faux ; Yann partira.
      await mancheDe(FAMILLE, F.Marie, '2026-11-15', T(21), [[F.Paul, F.Yann, 'faux']]);
      // Le 16 (T22) : Paul et Hugo ont répondu pareil. Sur la carte de Paul, Marie a posé Hugo (jumeau) ; sur celle de
      // Hugo, Inès (faux) ; sur celle d'Inès, Paul (faux). Après la redistribution (R4), la carte fausse est à Paul.
      await mancheDe(FAMILLE, F.Marie, '2026-11-16', T(22), [[F.Paul, F.Hugo, 'jumeau'], [F.Hugo, F.Ines, 'faux'], [F.Ines, F.Paul, 'faux']]);
      // Le 17 (T23) : sur la carte de Paul, Hugo (faux) ; sur celle d'Inès, Inès (juste).
      await mancheDe(FAMILLE, F.Marie, '2026-11-17', T(23), [[F.Paul, F.Hugo, 'faux'], [F.Ines, F.Ines, 'juste']]);
      // Le 18 (T24) : sur la carte de Paul, Paul (juste) ; celle d'Inès, passée.
      await mancheDe(FAMILLE, F.Marie, '2026-11-18', T(24), [[F.Paul, F.Paul, 'juste'], [F.Ines, null, 'passe']]);
      // Le 19 (T25), la manche du jour, pas encore révélée : sur la carte de Paul, Hugo (faux).
      await mancheDe(FAMILLE, F.Marie, '2026-11-19', T(25), [[F.Paul, F.Hugo, 'faux']]);
      // La manche de Paul, le 17 (T23) : sur la carte d'Inès, il a posé Marie (faux). Pas une surprise pour Marie.
      await mancheDe(FAMILLE, F.Paul, '2026-11-17', T(23), [[F.Ines, F.Marie, 'faux']]);
      // Dans « Amis », la manche de Hugo, le 17 (T23) : sur la carte de Léa, il a posé Zoé (faux).
      await mancheDe(AMIS, A.Hugo, '2026-11-17', T(23), [[A.Lea, A.Zoe, 'faux']]);

      // Les titres de « Famille ». Semaine du 26 octobre (dimanche 1er novembre) : Marie, Paul, Paul. Semaine du
      // 2 novembre (dimanche 8) : Le Devin Yann ; Le Fidèle Marie, Yann et Xavier ; Le Pas de Côté de Yann, le mardi 3.
      // Semaine du 9 novembre (dimanche 15) : Paul, Inès, Hugo et Marie (écrits dans cet ordre), Le Sans-Faute de Paul,
      // la surprise T20. Le Pas de Côté d'Inès, le mardi 17 (la semaine en cours).
      await titre(FAMILLE, 'devin', '2026-11-01', F.Marie);
      await titre(FAMILLE, 'mystere', '2026-11-01', F.Paul);
      await titre(FAMILLE, 'fidele', '2026-11-01', F.Paul);
      await titre(FAMILLE, 'pas_de_cote', '2026-11-03', F.Yann, T(10));
      await titre(FAMILLE, 'devin', '2026-11-08', F.Yann);
      for (const nom of ['Marie', 'Yann', 'Xavier'] as const) await titre(FAMILLE, 'fidele', '2026-11-08', F[nom]);
      await titre(FAMILLE, 'devin', '2026-11-15', F.Paul);
      await titre(FAMILLE, 'mystere', '2026-11-15', F.Ines);
      await titre(FAMILLE, 'fidele', '2026-11-15', F.Hugo);
      await titre(FAMILLE, 'fidele', '2026-11-15', F.Marie);
      await titre(FAMILLE, 'sans_faute', '2026-11-15', F.Paul);
      await titre(FAMILLE, 'surprise', '2026-11-15', null, T(20));
      await titre(FAMILLE, 'pas_de_cote', '2026-11-17', F.Ines, T(23));
      // Dans « Amis », Hugo est Le Devin du 15.
      await titre(AMIS, 'devin', '2026-11-15', A.Hugo);
      // Les tempéraments : Paul, L'Original de « Famille » ; Hugo, Le Pont de « Famille », L'Original d'« Amis », Le
      // Mesuré ; Inès, Le Tranché, daté du dimanche 22 (pas encore annoncé le 19).
      await base.admin.query(`INSERT INTO temperament (id, sorte, joueur_id, cercle_id, membre_id, depuis) VALUES
        (gen_random_uuid(), 'original', NULL, $1, $2, '2026-11-15'), (gen_random_uuid(), 'pont', NULL, $1, $3, '2026-11-15'),
        (gen_random_uuid(), 'original', NULL, $4, $5, '2026-11-15'), (gen_random_uuid(), 'mesure', $6, NULL, NULL, '2026-11-15'),
        (gen_random_uuid(), 'tranche', $7, NULL, NULL, '2026-11-22')`, [FAMILLE, F.Paul, F.Hugo, AMIS, A.Hugo, J.Hugo.id, J.Ines.id]);

      // Nina a ouvert le lien d'invitation de Marie le mercredi 18 à midi : il est lié à son compte, elle n'est pas entrée.
      await base.admin.query(`INSERT INTO invitation (id, sorte, empreinte_jeton, cercle_id, invitant_membre_id, accord_invitant_version,
          accord_invitant_le, expire_le, lie_le, invite_joueur_id) VALUES ($1, 'invite', $2, $3, $4, 1, $5, $6, $5, $7)`,
      [randomUUID(), randomUUID().replace(/-/g, '').padEnd(64, '0'), FAMILLE, F.Marie, A_PARIS('2026-11-18', 12),
        A_PARIS('2026-11-25', 12), J.Nina.id]);

      // Yann et Xavier quittent « Famille », bien après les manches (la base date le départ de l'heure réelle) : elle vide
      // leur place dans les titres et le visage posé sur la carte de Paul (le verdict reste), et efface le Pas de Côté
      // de Yann (déclencheur `membre_avant_depart`).
      await base.admin.query('DELETE FROM membre WHERE id = ANY ($1::uuid[])', [[F.Yann, F.Xavier]]);

      s = await serveurDeTest(base, JEUDI_10H, { CLE_REPONSES: b64url(CLE_REPONSES_TEST) });
      for (const nom of Object.keys(J) as Nom[]) {
        jeton[nom] = await enTransaction(base.module('comptes'), {}, (c) =>
          ouvrirSession(c, s.config.secretSession as Buffer, J[nom].id, new Date('2027-03-01T00:00:00Z')));
      }
    });
    after(async () => {
      await s?.fin();
      await base?.fin();
    });

    test('Le Cercle : les huit barres d’après le portrait que voit le cercle (règle 19), celui de Marie compris', async () => {
      const c = await cercleDe('Marie');
      const tous = [F.Marie, F.Paul, F.Hugo, F.Ines];
      assert.deepEqual(c.membres.map((m: { visage: { id: string } }) => m.visage.id), tous);
      // L : Paul, 18 penchants vers le pôle 0 jusqu'à T24 : W = 9, centre 2/13 ; Inès, vers le pôle 1 : 11/13. Marie,
      // 15 penchants visibles : W = 7,5, floue pour le cercle, et pour elle-même dans Le Cercle (lecture jugée sûre par
      // le lot 0), bien que son portrait entier (T25 et T26 compris, W = 8,5) soit net dans Moi. Hugo : deux réponses.
      for (const b of c.barres) {
        if (b.tension === 'L') {
          assert.deepEqual(b, { tension: 'L', nets: [{ membre: F.Paul, centre: 154 }, { membre: F.Ines, centre: 846 }], flous: [F.Marie, F.Hugo] });
        } else {
          assert.deepEqual(b, { tension: b.tension, nets: [], flous: tous }, b.tension);
        }
      }
      const moi = (await s.demande('GET', '/api/moi', { jeton: jeton.Marie })).json.donnees;
      assert.equal(moi.curseurs.find((x: { tension: string }) => x.tension === 'L').net, true, 'dans Moi, son portrait entier est net');
      // Paul voit les mêmes barres : elles ne dépendent pas de qui regarde.
      const p = await cercleDe('Paul');
      assert.deepEqual(p.barres, c.barres);
      assert.deepEqual(p.membres.map((m: { moi: boolean }) => m.moi), [false, true, false, false]);
    });

    /** Tout ce que reçoivent de « Famille » ceux qui regardent Marie : Le Cercle, les titres passés, l'écran de Marie. */
    const lectures = async (noms: readonly Nom[] = ['Paul', 'Hugo', 'Ines']) => {
      const sortie: string[] = [];
      for (const nom of noms) {
        for (const [chemin, corps] of [['/api/cercle/voir', { cercle: FAMILLE }], ['/api/cercle/titres', { cercle: FAMILLE }],
          ['/api/proche', { cercle: FAMILLE, membre: F.Marie }]] as const) {
          const r = await demande(nom, chemin, corps);
          assert.equal(r.statut, 200, `${nom} ${chemin} ${r.texte}`);
          sortie.push(`${nom} ${chemin} ${r.texte}`);
        }
      }
      return sortie;
    };
    /** Chaque variante des avis de Marie posée, ce que reçoivent ses proches à cet instant : tout identique. */
    const rienNeBouge = async (quand: Date, variantes: readonly (readonly [string, R | null][])[], noms?: readonly Nom[]) => a(quand, async () => {
      const vues: string[][] = [];
      for (const variante of variantes) {
        for (const [texte, r] of variante) await changer('Marie', texte, r);
        vues.push(await lectures(noms));
      }
      for (const v of vues.slice(1)) assert.deepEqual(v, vues[0], quand.toISOString());
    });
    const barreL = (quand: Date) => a(quand, async () => (await cercleDe('Paul')).barres.find((b: { tension: string }) => b.tension === 'L'));

    test('rien avant 18h : les avis de Marie aux textes pas encore révélés ne changent pas d’un octet ce que ses proches reçoivent ; à 18h, si', async () => {
      // T25 (fermé, deviné aujourd'hui) et T26 (ouvert) : ses avis, inversés, neutres, ou aucun.
      const variantes: [R | null, R | null][] = [[TF, TF], [TD, TD], [NEUTRE, { position: 3, raison: 4 }], [null, null], [TD, null]];
      try {
        for (const quand of [JEUDI_10H, A_PARIS('2026-11-19', 17, 59, 59)]) {
          await rienNeBouge(quand, variantes.map(([x, y]) => [[T(25), x], [T(26), y]]));
        }
        // À 18h, T25 se révèle : le curseur de Marie bouge pour le cercle, ce que ces lectures montreraient. Avec son
        // « Tout à fait d'accord », W = 8, centre 2/12 ; avec « Pas du tout d'accord », W = 8, centre (2 + 1/2)/12.
        const apres = async (r: R) => {
          await changer('Marie', T(25), r);
          return barreL(A_PARIS('2026-11-19', 18));
        };
        assert.deepEqual(await apres(TF), {
          tension: 'L', nets: [{ membre: F.Marie, centre: 167 }, { membre: F.Paul, centre: 148 }, { membre: F.Ines, centre: 846 }], flous: [F.Hugo],
        });
        assert.deepEqual((await apres(TD)).nets[0], { membre: F.Marie, centre: 208 });
      } finally {
        await changer('Marie', T(25), TF);
        await changer('Marie', T(26), TF);
      }
    });

    test('après 18h et le lendemain (cas A de la revue) : le texte tout juste fermé, réponse en retard comprise, ne bouge rien avant le 18h suivant', async () => {
      // T26 (le 19) ferme à 18h le 19 : une réponse posée à 18:04 est en retard sur lui, révélée le 20 à 18h. T27 (le 20)
      // s'ouvre à 18h le 19.
      const variantes: [R | null, R | null][] = [[TF, TF], [TD, TD], [NEUTRE, { position: 3, raison: 4 }], [null, null], [TD, null], [null, TD]];
      try {
        for (const quand of [A_PARIS('2026-11-19', 18), A_PARIS('2026-11-19', 18, 4), A_PARIS('2026-11-19', 18, 10, 1),
          A_PARIS('2026-11-20', 10), A_PARIS('2026-11-20', 17, 59, 59)]) {
          await rienNeBouge(quand, variantes.map(([x, y]) => [[T(26), x], [T(27), y]]));
        }
        await changer('Marie', T(26), TF);
        const tf = await barreL(A_PARIS('2026-11-20', 18));
        await changer('Marie', T(26), TD);
        assert.notDeepEqual(tf, await barreL(A_PARIS('2026-11-20', 18)), 'à 18h le 20, T26 se révèle');
      } finally {
        await changer('Marie', T(26), TF);
        await changer('Marie', T(27), null);
      }
    });

    test('un dimanche (cas B de la revue) : le texte du samedi attend le dimanche 18h ; celui du dimanche, le lundi', async () => {
      // T28 (le samedi 21) ferme le samedi à 18h et se révèle le dimanche à 18h, quand tombent aussi les titres et les
      // tempéraments ; T29 (le dimanche 22) ferme alors, et ne se révèle que le lundi à 18h.
      const variantes: [R | null, R | null][] = [[TF, TF], [TD, TD], [NEUTRE, NEUTRE], [null, null], [TD, null], [null, TF]];
      try {
        await changer('Marie', T(27), TF);
        for (const quand of [A_PARIS('2026-11-21', 18), A_PARIS('2026-11-22', 10), A_PARIS('2026-11-22', 17, 59, 59)]) {
          await rienNeBouge(quand, variantes.map(([x, y]) => [[T(28), x], [T(29), y]]));
        }
        await changer('Marie', T(28), TF);
        for (const quand of [A_PARIS('2026-11-22', 18), A_PARIS('2026-11-22', 18, 9), A_PARIS('2026-11-23', 17, 59, 59)]) {
          await rienNeBouge(quand, [TF, TD, NEUTRE, null].map((y) => [[T(29), y]]));
        }
        const tf = await barreL(A_PARIS('2026-11-22', 18));
        await changer('Marie', T(28), TD);
        assert.notDeepEqual(tf, await barreL(A_PARIS('2026-11-22', 18)), 'le dimanche à 18h, T28 se révèle');
      } finally {
        for (const n of [27, 28, 29]) await changer('Marie', T(n), null);
      }
    });

    test('la manche du jour de celui qui regarde (cas C de la revue) : la carte de Marie ne dit rien avant 18h, ni verdict, ni surprise', async () => {
      // Aujourd'hui, Paul devine T25, avec la carte de Marie. Sa réponse, le visage posé et le verdict écrit au geste
      // varient ensemble : ce que Paul reçoit ne bouge pas avant 18h. À 18h, la surprise entre, et seulement si c'est faux.
      const id = randomUUID();
      const carte = randomUUID();
      await base.admin.query('INSERT INTO manche (id, cercle_id, devineur_membre_id, jour, texte_id, validee) VALUES ($1, $2, $3, $4, $5, true)',
        [id, FAMILLE, F.Paul, '2026-11-19', T(25)]);
      await base.admin.query(`INSERT INTO carte (id, manche_id, cercle_id, ordre, auteur_membre_id, qui_et_pourquoi, visage_membre_id, verdict)
        VALUES ($1, $2, $3, 1, $4, false, $5, 'faux')`, [carte, id, FAMILLE, F.Marie, F.Hugo]);
      const etats: [R, string | null, string][] = [[TF, F.Hugo, 'faux'], [TD, F.Hugo, 'faux'], [TD, F.Marie, 'juste'], [NEUTRE, F.Ines, 'jumeau'], [TF, null, 'passe']];
      const poserEtat = async ([r, v, verdict]: [R, string | null, string]) => {
        await changer('Marie', T(25), r);
        await base.admin.query('UPDATE carte SET visage_membre_id = $2, verdict = $3 WHERE id = $1', [carte, v, verdict]);
      };
      try {
        for (const quand of [JEUDI_10H, A_PARIS('2026-11-19', 17, 59, 59)]) {
          await a(quand, async () => {
            const vues: string[][] = [];
            for (const e of etats) {
              await poserEtat(e);
              vues.push(await lectures(['Paul']));
            }
            for (const v of vues.slice(1)) assert.deepEqual(v, vues[0], quand.toISOString());
          });
        }
        await poserEtat([TF, F.Hugo, 'faux']);
        // À 18h, la surprise entre une fois le verdict de la carte vu (sa révélation lue jusqu'au bout), ou au 18h suivant
        // (D-115 point 22) : pas avant.
        const surprises = async (quand: Date) => (await a(quand, () => procheDe('Paul', F.Marie))).surprises.map((x: { texte: { id: string } }) => x.texte.id);
        assert.deepEqual(await surprises(A_PARIS('2026-11-19', 18)), [], 'à 18h, verdict pas encore vu');
        await marquer('Paul', A_PARIS('2026-11-19', 18), 'fin');
        assert.deepEqual(await surprises(A_PARIS('2026-11-19', 18)), [T(25)], 'à 18h, verdict vu : la surprise entre');
        await poserEtat([TF, F.Marie, 'juste']);
        assert.deepEqual((await a(A_PARIS('2026-11-19', 18), () => procheDe('Paul', F.Marie))).surprises, []);
        await poserEtat([TF, F.Hugo, 'faux']);
        await oublierLaMarque('Paul', '2026-11-19');
        assert.deepEqual(await surprises(A_PARIS('2026-11-20', 17, 59, 59)), []);
        assert.deepEqual(await surprises(A_PARIS('2026-11-20', 18)), [T(25)], 'au 18h suivant');
      } finally {
        await oublierLaMarque('Paul', '2026-11-19');
        await base.admin.query('DELETE FROM manche WHERE id = $1', [id]);
        await changer('Marie', T(25), TF);
      }
    });

    test('sous les visages : titres et badges de la semaine, puis tempéraments (règle 13), de ce cercle et de la personne seulement', async () => {
      const sous = (c: { membres: { visage: { id: string }; distinctions: string[] }[] }) => c.membres.map((m) => [m.visage.id, m.distinctions]);
      const famille = await cercleDe('Marie');
      assert.deepEqual(sous(famille), [
        [F.Marie, ['fidele']],
        [F.Paul, ['devin', 'sans_faute', 'original']],
        // Le Pont de « Famille » et Le Mesuré de la personne ; ni Le Devin ni L'Original d'« Amis ».
        [F.Hugo, ['fidele', 'pont', 'mesure']],
        // Le Tranché d'Inès date du dimanche 22 : pas encore.
        [F.Ines, ['mystere', 'pas_de_cote']],
      ]);
      assert.deepEqual(famille.surpriseSemaine, { id: T(20), titre: `Texte ${T(20)}` });
      // Dans « Amis », Hugo porte Le Devin et L'Original d'« Amis », et Le Mesuré ; pas Le Pont de « Famille ».
      const amis = await cercleDe('Hugo', AMIS);
      assert.deepEqual(sous(amis), [[A.Lea, []], [A.Hugo, ['devin', 'original', 'mesure']], [A.Zoe, []]]);
      assert.equal(amis.surpriseSemaine, null);
      // Le dimanche 22 à 17:59:59, rien ne change ; à 18h, les titres du 15 et le Pas de Côté du 17 s'en vont, Le
      // Tranché d'Inès arrive (aucun titre n'est écrit pour le 22 dans ce décor).
      assert.deepEqual(sous(await a(A_PARIS('2026-11-22', 17, 59, 59), () => cercleDe('Marie'))), sous(famille));
      assert.deepEqual(sous(await a(A_PARIS('2026-11-22', 18), () => cercleDe('Marie'))), [
        [F.Marie, []], [F.Paul, ['original']], [F.Hugo, ['pont', 'mesure']], [F.Ines, ['tranche']],
      ]);
      // L'écran d'un proche porte les mêmes.
      assert.deepEqual((await procheDe('Marie', F.Hugo)).distinctions, ['fidele', 'pont', 'mesure']);
      assert.deepEqual((await procheDe('Paul', F.Ines)).distinctions, ['mystere', 'pas_de_cote']);
      assert.deepEqual((await procheDe('Lea', A.Hugo, AMIS)).distinctions, ['devin', 'original', 'mesure']);
    });

    test('les tempéraments de la personne, pour Moi : la même garde sur la date que sous les visages', async () => {
      const siens = (nom: Nom, instant: Date) => enTransaction(base.module('jeu'), { joueur: J[nom].id, instant },
        (c) => temperamentsDeLaPersonne(c, J[nom].id));
      assert.deepEqual(await siens('Hugo', JEUDI_10H), [
        { temperament: 'original', cercle: 'Amis-TRACE4' }, { temperament: 'pont', cercle: 'Famille-FAM4' }, { temperament: 'mesure', cercle: null },
      ]);
      // Le Tranché d'Inès date du dimanche 22 : ni Le Cercle ni Moi ne le disent avant son 18h.
      assert.deepEqual(await siens('Ines', A_PARIS('2026-11-22', 17, 59, 59)), []);
      assert.deepEqual(await siens('Ines', A_PARIS('2026-11-22', 18)), [{ temperament: 'tranche', cercle: null }]);
    });

    test('Moi et Le Cercle disent la même chose des tempéraments d’une même personne, au même instant (intégration 2)', async () => {
      // Moi (`GET /api/moi`, et Mes titres, `GET /api/moi/titres`) passe par le lecteur unique de la personne
      // (`temperamentsDeLaPersonne`) ; Le Cercle, par celui du cercle (`temperamentsDuCercle`). Sous son visage, dans
      // chacun de ses cercles : ses tempéraments de ce cercle, puis ceux de la personne, dans l'ordre du moteur ; dans
      // Moi : les mêmes, chacun une fois, avec le nom de son cercle.
      const TEMPERAMENTS = ['original', 'pont', 'mesure', 'tranche'];
      const memeChose = async (nom: 'Hugo' | 'Ines', cercles: readonly [typeof FAMILLE, string, string][]) => {
        const moi = await s.demande('GET', '/api/moi', { jeton: jeton[nom] });
        assert.equal(moi.statut, 200, moi.texte);
        const titres = await s.demande('GET', '/api/moi/titres', { jeton: jeton[nom] });
        assert.equal(titres.statut, 200, titres.texte);
        const siens = moi.json.donnees.temperaments as { temperament: string; cercle: string | null }[];
        assert.deepEqual(titres.json.donnees.temperaments, siens, 'Mes titres dit la même chose que Moi');
        const noms = cercles.map(([, nomCercle]) => nomCercle);
        for (const t of siens) assert.ok(t.cercle === null || noms.includes(t.cercle), `${t.temperament} : un cercle qui n'est pas le sien`);
        for (const [cercle, nomCercle, membre] of cercles) {
          const visage = (await cercleDe(nom, cercle)).membres.find((m: { visage: { id: string } }) => m.visage.id === membre);
          assert.ok(visage, `${nom} dans ${nomCercle}`);
          assert.deepEqual(visage.distinctions.filter((d: string) => TEMPERAMENTS.includes(d)),
            siens.filter((t) => t.cercle === nomCercle || t.cercle === null).map((t) => t.temperament), `${nom} dans ${nomCercle}`);
        }
        return siens.map((t) => t.temperament);
      };
      const hugo: [typeof FAMILLE, string, string][] = [[FAMILLE, 'Famille-FAM4', F.Hugo], [AMIS, 'Amis-TRACE4', A.Hugo]];
      const ines: [typeof FAMILLE, string, string][] = [[FAMILLE, 'Famille-FAM4', F.Ines]];
      assert.deepEqual(await memeChose('Hugo', hugo), ['original', 'pont', 'mesure']);
      assert.deepEqual(await memeChose('Ines', ines), []);
      // Le Tranché d'Inès date du dimanche 22 : ni Moi ni Le Cercle ne le disent avant son 18h ; tous deux à 18h.
      assert.deepEqual(await a(A_PARIS('2026-11-22', 17, 59, 59), () => memeChose('Ines', ines)), []);
      assert.deepEqual(await a(A_PARIS('2026-11-22', 18), () => memeChose('Ines', ines)), ['tranche']);
      assert.deepEqual(await a(A_PARIS('2026-11-22', 18), () => memeChose('Hugo', hugo)), ['original', 'pont', 'mesure']);
    });

    test('les titres passés (5.5) : semaine close par semaine close, « un ancien membre », sans Pas de Côté d’un partant, sans surprise', async () => {
      const t = await titresDe('Marie');
      assert.deepEqual(t.cercle, { id: FAMILLE, nom: 'Famille-FAM4' });
      assert.deepEqual(t.semaines, [
        { semaine: typographier('Semaine du 9 novembre'), lignes: [
          { distinction: 'devin', titulaires: [visage('Paul')], anciensMembres: 'aucun' },
          { distinction: 'mystere', titulaires: [visage('Ines')], anciensMembres: 'aucun' },
          // Dans l'ordre d'arrivée, pas dans celui de l'écriture.
          { distinction: 'fidele', titulaires: [visage('Marie'), visage('Hugo')], anciensMembres: 'aucun' },
          { distinction: 'sans_faute', titulaires: [visage('Paul')], anciensMembres: 'aucun' },
        ] },
        // Yann et Xavier sont partis : deux anciens membres, qui ne se distinguent pas ; le Pas de Côté de Yann est effacé.
        { semaine: typographier('Semaine du 2 novembre'), lignes: [
          { distinction: 'devin', titulaires: [], anciensMembres: 'un' },
          { distinction: 'fidele', titulaires: [visage('Marie')], anciensMembres: 'plusieurs' },
        ] },
        { semaine: typographier('Semaine du 26 octobre'), lignes: [
          { distinction: 'devin', titulaires: [visage('Marie')], anciensMembres: 'aucun' },
          { distinction: 'mystere', titulaires: [visage('Paul')], anciensMembres: 'aucun' },
          { distinction: 'fidele', titulaires: [visage('Paul')], anciensMembres: 'aucun' },
        ] },
      ]);
      assert.ok(!JSON.stringify(t).includes(T(20)), 'la surprise de la semaine n’est pas un titre');
      assert.equal((await cercleDe('Marie')).titresPasses, true);
      // Le Pas de Côté d'Inès (le 17) entre avec sa semaine, close le dimanche 22 à 18h. D'un jour d'avant le jour révélé, il
      // y entre à 18h, quand il quitte son visage, sans attendre la révélation de Marie, qu'elle n'ouvre pas (D-140
      // point 7) ; avant, il attendait le lundi 23 à 18h. Il ne quitte jamais Le Cercle.
      assert.deepEqual((await a(A_PARIS('2026-11-22', 17, 59, 59), () => titresDe('Marie'))).semaines, t.semaines);
      const avecInes = [{ semaine: typographier('Semaine du 16 novembre'), lignes: [
        { distinction: 'pas_de_cote', titulaires: [visage('Ines')], anciensMembres: 'aucun' }] }, ...t.semaines];
      for (const [jour, h, m, s] of [['2026-11-22', 18, 0, 0], ['2026-11-23', 17, 59, 59], ['2026-11-23', 18, 0, 0]] as const) {
        assert.deepEqual((await a(A_PARIS(jour, h, m, s), () => titresDe('Marie'))).semaines, avecInes, `${jour} ${h}h${m}`);
      }
      // Le dimanche 1er novembre à 17:59:59 : aucune semaine close n'a de titre ; à 18h, la première a ses titres, mais
      // Marie n'a pas ouvert sa révélation de ce dimanche : elle entre le lundi 2 à 18h, au plus tard.
      const tot = await a(A_PARIS('2026-11-01', 17, 59, 59), async () => [await titresDe('Marie'), await cercleDe('Marie')]);
      assert.deepEqual([tot[0].semaines, tot[1].titresPasses], [[], false]);
      assert.equal((await a(A_PARIS('2026-11-01', 18), () => cercleDe('Marie'))).titresPasses, false, 'pas encore vue annoncée');
      assert.equal((await a(A_PARIS('2026-11-02', 17, 59, 59), () => cercleDe('Marie'))).titresPasses, false);
      assert.equal((await a(A_PARIS('2026-11-02', 18), () => cercleDe('Marie'))).titresPasses, true, 'au 18h suivant');
      // « Amis » : la semaine du 9 novembre, Le Devin Hugo ; rien de « Famille ».
      assert.deepEqual((await titresDe('Hugo', AMIS)).semaines, [{ semaine: typographier('Semaine du 9 novembre'), lignes: [
        { distinction: 'devin', titulaires: [{ id: A.Hugo, pseudo: J.Hugo.pseudo, rond: J.Hugo.rond }], anciensMembres: 'aucun' },
      ] }]);
    });

    test('l’écran d’un proche (4.3) : les paires de curseurs, nets à deux d’abord ; ses surprises, de la plus récente à la plus ancienne', async () => {
      const p = await procheDe('Marie', F.Paul);
      assert.deepEqual([p.cercle, p.visage], [{ id: FAMILLE, nom: 'Famille-FAM4' }, visage('Paul')]);
      // L d'abord : Marie (son portrait entier, T25 et T26 compris : W = 8,5, centre 2/12,5) et Paul (vu : W = 9) y sont
      // nets tous les deux ; puis les sept autres, dans l'ordre fixe.
      assert.deepEqual(p.curseurs.map((x: { toi: { tension: string } }) => x.toi.tension), ['L', 'S', 'EM', 'SR', 'P', 'T', 'SO', 'EP']);
      assert.deepEqual(p.curseurs[0], { toi: { tension: 'L', net: true, centre: 160, largeur: 250 }, lui: { tension: 'L', net: true, centre: 154, largeur: 250 } });
      assert.deepEqual(p.curseurs[1], { toi: { tension: 'S', net: false, centre: 500, largeur: 950 }, lui: { tension: 'S', net: false, centre: 500, largeur: 950 } });
      // Ses surprises : T23 (Marie pensait à Hugo ; sa raison de rang 2, écrite), T22 (la carte servie comme celle de Hugo
      // est à Paul après la redistribution ; Marie pensait à Inès), T21 (Yann est parti : null, « un ancien membre »).
      // Ni T24 (juste), ni T25 (la manche du jour, pas encore révélée).
      const r2 = (await base.admin.query<{ texte: string }>(
        "SELECT r->>'texte' AS texte FROM texte, jsonb_array_elements(contenu->'raisons') r WHERE id = $1 AND r->>'id' = 'r2'", [T(23)])).rows[0]?.texte;
      assert.ok(r2);
      assert.deepEqual(p.surprises, [
        { texte: { id: T(23), titre: `Texte ${T(23)}` }, reponse: { position: 5, raison: { rang: 2, texte: typographier(r2) } }, tuPensais: visage('Hugo') },
        { texte: { id: T(22), titre: `Texte ${T(22)}` }, reponse: { position: 5, raison: 'aucune' }, tuPensais: visage('Ines') },
        { texte: { id: T(21), titre: `Texte ${T(21)}` }, reponse: { position: 5, raison: 'aucune' }, tuPensais: null },
      ]);
      // Hugo : la carte de Paul, où Marie l'avait posé, était un jumeau ; aucune surprise. Ils ne sont nets ensemble
      // nulle part : l'ordre fixe.
      const h = await procheDe('Marie', F.Hugo);
      assert.deepEqual(h.surprises, []);
      assert.deepEqual(h.curseurs.map((x: { toi: { tension: string } }) => x.toi.tension), ORDRE);
      // Inès : T22 (Marie pensait à Paul) ; pas T23, où c'est Paul qui devinait.
      assert.deepEqual((await procheDe('Marie', F.Ines)).surprises, [
        { texte: { id: T(22), titre: `Texte ${T(22)}` }, reponse: { position: 1, raison: 'aucune' }, tuPensais: visage('Paul') },
      ]);
      // Paul regarde Inès : sa manche du 17 (il pensait à Marie), pas celles de Marie.
      assert.deepEqual((await procheDe('Paul', F.Ines)).surprises, [
        { texte: { id: T(23), titre: `Texte ${T(23)}` }, reponse: { position: 1, raison: 'aucune' }, tuPensais: visage('Marie') },
      ]);
      // Hugo regarde Léa, dans « Amis » : sa manche d'« Amis ».
      assert.deepEqual((await procheDe('Hugo', A.Lea, AMIS)).surprises.map((x: { texte: { id: string } }) => x.texte.id), [T(23)]);
    });

    test('à 18h, la manche du jour se révèle : sa surprise entre en tête une fois son verdict vu, ou au 18h suivant (D-115 point 22) ; à 17:59:59, pas encore', async () => {
      const ids = (p: { surprises: { texte: { id: string } }[] }) => p.surprises.map((x) => x.texte.id);
      const avant = [T(23), T(22), T(21)];
      const surprises = async (quand: Date) => ids(await a(quand, () => procheDe('Marie', F.Paul)));
      assert.deepEqual(await surprises(A_PARIS('2026-11-19', 17, 59, 59)), avant);
      await oublierLaMarque('Marie', '2026-11-19');
      try {
        // À 18h, Marie n'a pas ouvert sa révélation : pas encore. Sur l'étape de la carte de Paul, la carte encore fermée :
        // pas encore (un verdict se voit une fois son étape passée). L'étape d'après, le vote : la surprise entre.
        assert.deepEqual(await surprises(A_PARIS('2026-11-19', 18)), avant, 'pas encore ouverte');
        await marquer('Marie', A_PARIS('2026-11-19', 18), `a-${FAMILLE}-1`);
        assert.deepEqual(await surprises(A_PARIS('2026-11-19', 18)), avant, 'la carte encore fermée');
        await marquer('Marie', A_PARIS('2026-11-19', 18), 'vote');
        const apres = await a(A_PARIS('2026-11-19', 18), () => procheDe('Marie', F.Paul));
        assert.deepEqual(ids(apres), [T(25), ...avant], 'la carte passée : vu');
        assert.deepEqual(apres.surprises[0].tuPensais, visage('Hugo'));
        // Sans la marque : au 18h suivant.
        await oublierLaMarque('Marie', '2026-11-19');
        assert.deepEqual(await surprises(A_PARIS('2026-11-20', 17, 59, 59)), avant);
        assert.deepEqual(await surprises(A_PARIS('2026-11-20', 18)), [T(25), ...avant], 'au 18h suivant');
      } finally {
        await oublierLaMarque('Marie', '2026-11-19');
      }
    });

    test('les refus : soi-même (lecture jugée sûre par le lot 0), un membre parti ou inconnu, un autre cercle, un corps de travers, sans session', async () => {
      const refus = async (nom: Nom, corps: unknown) => {
        const r = await demande(nom, '/api/proche', corps);
        return [r.statut, r.json.erreur];
      };
      assert.deepEqual(await refus('Marie', { cercle: FAMILLE, membre: F.Marie }), [404, 'introuvable'], 'son propre visage ouvre Moi');
      assert.deepEqual(await refus('Marie', { cercle: FAMILLE, membre: F.Yann }), [404, 'introuvable'], 'un membre parti');
      assert.deepEqual(await refus('Marie', { cercle: FAMILLE, membre: randomUUID() }), [404, 'introuvable']);
      assert.deepEqual(await refus('Marie', { cercle: FAMILLE, membre: 'membre-inconnu' }), [404, 'introuvable']);
      assert.deepEqual(await refus('Marie', { cercle: FAMILLE, membre: A.Lea }), [404, 'introuvable'], 'le membre d’un autre cercle');
      assert.deepEqual(await refus('Marie', { cercle: AMIS, membre: A.Hugo }), [404, 'introuvable'], 'un cercle qui n’est pas le sien');
      assert.deepEqual(await refus('Hugo', { cercle: AMIS, membre: F.Paul }), [404, 'introuvable'], 'le membre d’un de ses autres cercles');
      for (const corps of [{ cercle: FAMILLE }, { cercle: FAMILLE, membre: F.Paul, x: 1 }, { cercle: FAMILLE, membre: 3 }, { cercle: 'a/b', membre: F.Paul }]) {
        assert.deepEqual(await refus('Marie', corps), [400, 'requete_invalide'], JSON.stringify(corps));
      }
      assert.equal((await s.demande('POST', '/api/proche', { corps: { cercle: FAMILLE, membre: F.Paul } })).json.erreur, 'non_connecte');
      assert.equal((await s.demande('POST', '/api/cercle/titres', { corps: { cercle: FAMILLE } })).json.erreur, 'non_connecte');
      const t = await demande('Marie', '/api/cercle/titres', { cercle: AMIS });
      assert.deepEqual([t.statut, t.json.erreur], [404, 'introuvable']);
      assert.equal((await demande('Marie', '/api/cercle/titres', { cercle: FAMILLE, membre: F.Paul })).statut, 400);
    });

    test('un invité lié, pas encore entré : rien du cercle vu, alors que la base lui laisse lire la place de celle qui l’invite', async () => {
      const resultat = await enTransaction(base.module('jeu'), { joueur: J.Nina.id, instant: JEUDI_10H }, async (c) => {
        const lisible = (await c.query<{ id: string }>('SELECT id FROM membre WHERE cercle_id = $1', [FAMILLE])).rows.map((l) => l.id);
        const membres = await membresDuCercle(c, FAMILLE, J.Nina.id);
        // Tout vu de la révélation : seule la garde de `membresDuCercle` laisse le cercle vide.
        const toutVu: VuALaDemande = async () => ({ jour: '2026-11-18', annonce: () => true, semaine: () => true, verdict: () => true });
        const sous = await sousLesVisages(c, FAMILLE, membres, JEUDI_10H, toutVu);
        return { lisible, membres, distinctions: [...sous.distinctions], surprise: sous.surprise,
          titres: await titresPassesDuCercle(c, FAMILLE, membres, JEUDI_10H, toutVu) };
      });
      assert.deepEqual(resultat.lisible, [F.Marie], 'la base lui laisse lire la place de Marie : la garde sert');
      assert.deepEqual([resultat.membres, resultat.distinctions, resultat.surprise, resultat.titres], [[], [], null, []]);
      for (const [chemin, corps] of [['/api/cercle/voir', { cercle: FAMILLE }], ['/api/cercle/titres', { cercle: FAMILLE }],
        ['/api/proche', { cercle: FAMILLE, membre: F.Marie }]] as const) {
        const r = await demande('Nina', chemin, corps);
        assert.deepEqual([r.statut, r.json.erreur], [404, 'introuvable'], chemin);
      }
    });

    test('le traceur : rien d’un autre cercle, aucun identifiant de joueur, dans tout ce que lisent Marie et Hugo', async () => {
      const toutDe = async (nom: Nom, cercle: string, membres: string[]) => {
        let tout = '';
        for (const quand of [JEUDI_10H, A_PARIS('2026-11-19', 18, 30), A_PARIS('2026-11-22', 19)]) {
          tout += await a(quand, async () => {
            let ici = (await demande(nom, '/api/cercle/voir', { cercle })).texte + (await demande(nom, '/api/cercle/titres', { cercle })).texte;
            for (const membre of membres) ici += (await demande(nom, '/api/proche', { cercle, membre })).texte;
            return ici;
          });
        }
        return tout;
      };
      const marie = await toutDe('Marie', FAMILLE, [F.Paul, F.Hugo, F.Ines]);
      const hugoFamille = await toutDe('Hugo', FAMILLE, [F.Marie, F.Paul, F.Ines]);
      const hugoAmis = await toutDe('Hugo', AMIS, [A.Lea, A.Zoe]);
      for (const [qui, tout] of [['Marie', marie], ['Hugo dans « Famille »', hugoFamille]] as const) {
        for (const mot of ['TRACE4', AMIS, A.Lea, A.Zoe, A.Hugo]) assert.ok(!tout.includes(mot), `${qui} : ${mot}`);
      }
      for (const mot of ['FAM4', FAMILLE, F.Marie, F.Paul, F.Ines, F.Hugo]) assert.ok(!hugoAmis.includes(mot), `Hugo dans « Amis » : ${mot}`);
      // Un visage ne porte que le numéro de membre (P-27) : jamais celui du joueur.
      for (const j of Object.values(J)) for (const tout of [marie, hugoFamille, hugoAmis]) assert.ok(!tout.includes(j.id));
    });

    test('les lectures ne changent rien : Le Cercle, les titres passés, l’écran d’un proche, avant et après 18h', async () => {
      for (const quand of [JEUDI_10H, A_PARIS('2026-11-22', 18, 5)]) {
        await a(quand, async () => {
          const demandes: Demande[] = [];
          for (const [nom, cercle, membre] of [['Marie', FAMILLE, F.Paul], ['Hugo', AMIS, A.Lea], ['Paul', FAMILLE, F.Marie]] as const) {
            demandes.push(['POST', '/api/cercle/voir', { jeton: jeton[nom], corps: { cercle } }],
              ['POST', '/api/cercle/titres', { jeton: jeton[nom], corps: { cercle } }],
              ['POST', '/api/proche', { jeton: jeton[nom], corps: { cercle, membre } }]);
          }
          const statuts = await lecturesSansEffet(s, base, demandes);
          assert.ok(statuts.every((x) => x === 200), statuts.join(' '));
        });
      }
    });
  });
}

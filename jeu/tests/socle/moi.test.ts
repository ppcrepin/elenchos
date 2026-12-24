// `GET /api/moi` et l'objet vu `barre_pleine` (« Moi, réduit », 23 décembre 2026 ; CONTRAT.md 2.11 ;
// src/serveur/routes/moi.ts, src/serveur/portrait-du-joueur.ts), sur une base d'essai et par le vrai serveur HTTP,
// dans les deux modes de la base :
// - liste fermée ; les huit curseurs dans l'ordre de Moi (règle 19), `touche` vrai pour chaque tension répondue,
//   entrée comprise, même par des Neutre (le cas qui l'a fait ajouter) ; la barre et sa ligne (règle 18) ;
// - les tempéraments de la table (R9, règle 13) : les siens seulement, avec le nom du cercle pour L'Original et Le Pont,
//   jamais ceux d'un proche que la base lui laisse lire, et pas avant le 18h du dimanche dont ils datent (la garde du
//   Cercle, intégration 2) ;
// - la barre pleine : montrée une fois, puis notée vue, elle disparaît ; ensuite « se précisent » tant qu'aucun curseur
//   n'est net ; aucune ligne dès qu'un curseur est net ;
// - les refus : sans session, en session provisoire ; `barre_pleine` avant la barre pleine, ou avec un cercle ;
// - un compte sans aucune réponse ; un texte sorti des portraits (règle 20), qui laisse sa tension touchée (ajouts de
//   la revue de code du 23 décembre 2026, constat 11) ;
// - les lectures ne changent rien ; le journal ne dit rien.
// Textes, joueurs et réponses inventés (lot inventé, jamais le vrai lot).

import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { after, before, describe, test } from 'node:test';
import { enTransaction } from '../../src/base/connexion.ts';
import type { CodeTension, Moi } from '../../src/contrat.ts';
import type { ModeRoles } from '../../src/serveur/config.ts';
import { b64url } from '../../src/serveur/crypto.ts';
import { instantParis } from '../../src/serveur/horloge.ts';
import { ouvrirSession } from '../../src/serveur/sessions.ts';
import { lotInvente } from '../../outils/lot-invente.ts';
import {
  baseDeTest, CLE_REPONSES_TEST, commeJoueur, empreinteDe, JOURS, MARDI_MIDI, nouveauJoueur, peupler, repondre,
  type BaseDeTest, type Joueur, type Monde,
} from './aides.ts';
import { lecturesSansEffet } from './aides-lectures.ts';
import { serveurDeTest, type ServeurDeTest } from './aides-serveur.ts';

const CLES_MOI = ['barre', 'curseurs', 'ligne', 'pseudo', 'temperaments'];
const CLES_CURSEUR = ['centre', 'largeur', 'net', 'tension', 'touche'];
const ORDRE: readonly CodeTension[] = ['S', 'EM', 'SR', 'P', 'T', 'SO', 'EP', 'L'];
/** Un curseur jamais touché, ou touché par des seuls Neutre (règle 17 : W = 0, centre 1/2, largeur 19/20). */
const FLOU = { net: false, centre: 500, largeur: 950 };

/** Les textes T07 à T60, en réserve (sans jour) : seize de la tension S, puis les autres tensions tour à tour. */
const EN_PLUS = Array.from({ length: 54 }, (_, i) => {
  const id = `T${String(i + 7).padStart(2, '0')}`;
  const tension: CodeTension = i < 16 ? 'S' : (['EM', 'SR', 'P', 'T', 'SO', 'EP', 'L'] as const)[(i - 16) % 7] as CodeTension;
  return { id, tension };
});

for (const mode of ['roles', 'repli'] as ModeRoles[]) {
  describe(`Moi, réduit : GET /api/moi, mode « ${mode} »`, () => {
    let base: BaseDeTest;
    let m: Monde;
    let s: ServeurDeTest;
    let zoe: Joueur;
    let yann: Joueur;
    const sessionDe = (joueur: string) => enTransaction(base.module('comptes'), {}, (c) =>
      ouvrirSession(c, s.config.secretSession as Buffer, joueur, new Date('2027-04-01T00:00:00Z')));
    const moiDe = async (jeton: string): Promise<Moi> => {
      const r = await s.demande('GET', '/api/moi', { jeton });
      assert.equal(r.statut, 200, r.texte);
      const moi = r.json.donnees as Moi;
      assert.deepEqual(Object.keys(moi).sort(), CLES_MOI, 'liste fermée');
      assert.equal(moi.curseurs.length, 8, 'toujours les huit');
      for (const c of moi.curseurs) assert.deepEqual(Object.keys(c).sort(), CLES_CURSEUR, 'liste fermée');
      assert.deepEqual([...moi.curseurs.map((c) => c.tension)].sort(), [...ORDRE].sort(), 'chaque tension une fois');
      return moi;
    };

    /** Moi lu le dimanche 25 octobre à 18h, le soir dont datent les tempéraments du monde inventé (`peupler`) : Moi les
     *  lit par `temperamentsDeLaPersonne`, avec la même garde sur `depuis` que sous les visages du Cercle (intégration 2,
     *  raccord 2) ; avant ce 18h, ni Moi ni Le Cercle ne les disent. Puis l'horloge revient. */
    const moiLeDimanche = async (jeton: string): Promise<Moi> => {
      const avant = s.horloge.maintenant();
      s.horloge.regler(instantParis(JOURS.dimanche, 18, 0));
      try { return await moiDe(jeton); } finally { s.horloge.regler(avant); }
    };

    before(async () => {
      base = await baseDeTest(mode);
      m = await peupler(base);
      // Cinquante-quatre textes de plus (lot inventé), pour remplir la barre (60 crans) et rendre un curseur net.
      const lot = lotInvente({ jours: 57, reserves: 0 });
      for (const { id, tension } of EN_PLUS) {
        const t = lot.textes.find((x) => x.id === id);
        if (!t) throw new Error(`lot inventé : ${id} manque`);
        const { id: _i, role: _r, tension: _t, sens: _s, empreinte: _e, erratum: _er, ...contenu } = t;
        await base.module('proprietaire').query(
          "INSERT INTO texte (id, role, tension, sens, contenu, empreinte) VALUES ($1, 'reserve', $2, 0, $3, $4)",
          [id, tension, JSON.stringify({ ...contenu, titre: `Texte ${id}`, ordreRaisons: ['r1', 'r2', 'r3', 'r4'] }), empreinteDe(id)]);
      }
      // Zoé : soixante réponses, toutes Neutre (la barre pleine, aucun curseur net). Yann : seize penchants sur la
      // tension S (W = 8 : son curseur est net), rien d'autre.
      zoe = await nouveauJoueur(base, 'Zoe-M7Q2', 'Z');
      yann = await nouveauJoueur(base, 'Yann-M7Q2', 'Y');
      await commeJoueur(base, zoe.id, async (c) => {
        for (const t of ['T01', 'T02', 'T03']) await repondre(c, zoe, t, { position: 3, raison: 1 }, 'entree');
        for (const t of ['T04', 'T05', 'T06', ...EN_PLUS.map((x) => x.id)]) await repondre(c, zoe, t, { position: 3, raison: 0 }, 'jour');
      });
      await commeJoueur(base, yann.id, async (c) => {
        for (const { id } of EN_PLUS.slice(0, 16)) await repondre(c, yann, id, { position: 5, raison: 0 }, 'jour');
      });
      s = await serveurDeTest(base, new Date(MARDI_MIDI), { CLE_REPONSES: b64url(CLE_REPONSES_TEST) });
    });
    after(async () => {
      await s?.fin();
      await base?.fin();
    });

    test('Hugo, cinq réponses Neutre : huit curseurs flous, les cinq tensions répondues touchées, la barre à 5 crans, « pas encore formé »', async () => {
      const moi = await moiDe(await sessionDe(m.hugo.id));
      assert.equal(moi.pseudo, m.hugo.pseudo);
      // Tous aussi larges : l'ordre des tensions. Sans `touche`, rien ne distinguerait S (répondu) de SO (jamais).
      assert.deepEqual(moi.curseurs, ORDRE.map((tension) => ({ tension, ...FLOU, touche: ['S', 'EM', 'SR', 'P', 'T'].includes(tension) })));
      assert.deepEqual(moi.barre, { crans: 5, total: 60 });
      assert.equal(moi.ligne, 'pas_encore_forme');
      // Ses tempéraments datent du dimanche 25 : rien le mardi. Ce dimanche à 18h, dans l'ordre de la règle 13 :
      // L'Original de son cercle « Amis », puis Le Mesuré.
      assert.deepEqual(moi.temperaments, []);
      assert.deepEqual((await moiLeDimanche(await sessionDe(m.hugo.id))).temperaments,
        [{ temperament: 'original', cercle: m.b.intitule }, { temperament: 'mesure', cercle: null }]);
    });

    test('Marie : ses deux penchants passent devant (plus étroits), au centre que le moteur donne ; aucun tempérament', async () => {
      const moi = await moiDe(await sessionDe(m.marie.id));
      // T04 (SR) et T05 (T), « Pas du tout d'accord » sans raison, sens 0 : un penchant de poids 1/2 vers le pôle 1.
      // Centre (2 + 1/2) / (4 + 1/2) = 0,556 ; largeur 19/20 − 7/80 × 1/2 = 0,906.
      const penchant = { net: false, centre: 556, largeur: 906, touche: true };
      assert.deepEqual(moi.curseurs, [
        { tension: 'SR', ...penchant }, { tension: 'T', ...penchant },
        ...(['S', 'EM', 'P', 'SO', 'EP', 'L'] as const).map((tension) => ({ tension, ...FLOU, touche: ['S', 'EM', 'P'].includes(tension) })),
      ]);
      assert.deepEqual(moi.temperaments, []);
      assert.ok(!JSON.stringify(moi).includes(m.b.intitule), 'rien d’un cercle qui n’est pas le sien');
    });

    test('Léa : Le Pont de son cercle, jamais L’Original ni Le Mesuré de Hugo, que la base lui laisse lire', async () => {
      assert.deepEqual((await moiDe(await sessionDe(m.lea.id))).temperaments, [], 'pas avant le dimanche 25 à 18h');
      assert.deepEqual((await moiLeDimanche(await sessionDe(m.lea.id))).temperaments, [{ temperament: 'pont', cercle: m.b.intitule }]);
    });

    test('Yann : un curseur net, en tête ; la barre à 16 crans ; aucune ligne', async () => {
      const moi = await moiDe(await sessionDe(yann.id));
      // Seize penchants vers le pôle 0 : W = 8, centre 2 / 12 = 0,167, largeur au plancher.
      assert.deepEqual(moi.curseurs[0], { tension: 'S', net: true, centre: 167, largeur: 250, touche: true });
      assert.ok(moi.curseurs.slice(1).every((c) => !c.net && !c.touche && c.largeur === 950));
      assert.deepEqual(moi.barre, { crans: 16, total: 60 });
      assert.equal(moi.ligne, null);
    });

    test('Zoé : la barre pleine montrée une fois, puis notée vue ; ensuite, plus de barre, et « se précisent »', async () => {
      const jeton = await sessionDe(zoe.id);
      const avant = await moiDe(jeton);
      assert.deepEqual(avant.barre, { crans: 60, total: 60 });
      assert.equal(avant.ligne, 'barre_pleine');
      assert.ok(avant.curseurs.every((c) => c.touche && !c.net), 'les huit tensions répondues, toutes en Neutre');
      assert.deepEqual((await moiDe(jeton)).ligne, 'barre_pleine', 'tant qu’elle n’est pas notée vue');
      // Un cercle avec l'objet : refusé, rien n'est noté.
      const avecCercle = await s.demande('POST', '/api/vu', { jeton, corps: { objet: 'barre_pleine', cercle: m.a.id } });
      assert.deepEqual([avecCercle.statut, avecCercle.json.erreur], [404, 'introuvable']);
      for (let i = 0; i < 2; i++) {
        const r = await s.demande('POST', '/api/vu', { jeton, corps: { objet: 'barre_pleine', cercle: null } });
        assert.deepEqual([r.statut, r.json.donnees], [200, { note: true }], 'noté, puis sans effet la seconde fois');
      }
      const apres = await moiDe(jeton);
      assert.equal(apres.barre, null);
      assert.equal(apres.ligne, 'se_precisent');
      const vus = await base.admin.query(`SELECT count(*)::int AS n FROM ${base.schema}.vu WHERE joueur_id = $1 AND objet = 'barre_pleine'`, [zoe.id]);
      assert.equal(vus.rows[0].n, 1);
    });

    test('`barre_pleine` avant la barre pleine : introuvable, et la barre reste', async () => {
      const jeton = await sessionDe(m.paul.id);
      const r = await s.demande('POST', '/api/vu', { jeton, corps: { objet: 'barre_pleine', cercle: null } });
      assert.deepEqual([r.statut, r.json.erreur], [404, 'introuvable']);
      assert.deepEqual((await moiDe(jeton)).barre, { crans: 5, total: 60 });
    });

    test('sans session : non_connecte ; en session provisoire : etape_incorrecte, pour la route et pour l’objet', async () => {
      assert.equal((await s.demande('GET', '/api/moi')).json.erreur, 'non_connecte');
      const provisoire = randomUUID();
      await commeJoueur(base, provisoire, (c) => c.query("INSERT INTO joueur (id, etat, cree_le) VALUES ($1, 'provisoire', now())", [provisoire]));
      const jp = await sessionDe(provisoire);
      const r = await s.demande('GET', '/api/moi', { jeton: jp });
      assert.deepEqual([r.statut, r.json.erreur], [409, 'etape_incorrecte']);
      const v = await s.demande('POST', '/api/vu', { jeton: jp, corps: { objet: 'barre_pleine', cercle: null } });
      assert.equal(v.json.erreur, 'introuvable');
    });

    test('un compte sans aucune réponse : huit curseurs flous, aucun touché, la barre vide, « pas encore formé »', async () => {
      const ines = await nouveauJoueur(base, `Ines-M7Q2-${mode}`, 'I');
      const moi = await moiDe(await sessionDe(ines.id));
      assert.deepEqual(moi.curseurs, ORDRE.map((tension) => ({ tension, ...FLOU, touche: false })));
      assert.deepEqual(moi.barre, { crans: 0, total: 60 });
      assert.equal(moi.ligne, 'pas_encore_forme');
      assert.deepEqual(moi.temperaments, []);
    });

    test('un texte sorti des portraits (règle 20) : son poids part, sa tension reste touchée, son cran reste', async () => {
      // T23, de la tension EM, auquel seule Rita penche (Zoé y a répondu Neutre, de poids nul).
      const rita = await nouveauJoueur(base, `Rita-M7Q2-${mode}`, 'R');
      await commeJoueur(base, rita.id, (c) => repondre(c, rita, 'T23', { position: 5, raison: 0 }, 'jour'));
      const jeton = await sessionDe(rita.id);
      const em = (moi: Moi) => moi.curseurs.find((c) => c.tension === 'EM');
      const avant = await moiDe(jeton);
      assert.equal(em(avant)?.touche, true);
      assert.ok(em(avant)?.centre !== FLOU.centre, 'avant : un penchant');
      await base.module('proprietaire').query("UPDATE texte SET retire_des_portraits_le = '2027-03-01' WHERE id = 'T23'");
      try {
        const apres = await moiDe(jeton);
        assert.deepEqual(em(apres), { tension: 'EM', ...FLOU, touche: true }, 'le poids part, la tension reste touchée');
        assert.deepEqual(apres.barre, { crans: 1, total: 60 }, 'la réponse reste : son cran aussi');
      } finally {
        await base.module('proprietaire').query("UPDATE texte SET retire_des_portraits_le = NULL WHERE id = 'T23'");
      }
    });

    test('une réponse illisible : `erreur_serveur`, et le journal ne dit ni pseudo, ni identifiant', async () => {
      const ugo = await nouveauJoueur(base, `Ugo-M7Q2-${mode}`, 'U');
      await commeJoueur(base, ugo.id, (c) => repondre(c, ugo, 'T24', { position: 2, raison: 0 }, 'jour'));
      // Le chiffre abîmé (31 octets, la taille que la base exige) : la clé ne l'ouvre plus.
      const abime = await base.admin.query(`UPDATE ${base.schema}.reponse SET chiffre = $2 WHERE joueur_id = $1`, [ugo.id, Buffer.alloc(31, 7)]);
      assert.equal(abime.rowCount, 1);
      const avant = s.journal.length;
      const r = await s.demande('GET', '/api/moi', { jeton: await sessionDe(ugo.id) });
      assert.deepEqual([r.statut, r.json.erreur], [500, 'erreur_serveur']);
      const ecrit = s.journal.slice(avant).join('');
      assert.ok(ecrit.length > 0, 'l’erreur est écrite');
      for (const v of [ugo.pseudo, ugo.id]) assert.ok(!ecrit.includes(v), v);
    });

    test('les lectures ne changent rien ; le journal ne dit ni pseudo, ni identifiant, ni nom de cercle', async () => {
      const jetons = await Promise.all([m.hugo.id, m.marie.id, zoe.id, yann.id].map(sessionDe));
      const statuts = await lecturesSansEffet(s, base, jetons.map((jeton) => ['GET', '/api/moi', { jeton }] as const));
      assert.ok(statuts.every((x) => x === 200));
      const tout = s.journal.join('');
      for (const v of [m.hugo.pseudo, m.hugo.id, zoe.pseudo, m.b.intitule]) assert.ok(!tout.includes(v), v);
    });
  });
}

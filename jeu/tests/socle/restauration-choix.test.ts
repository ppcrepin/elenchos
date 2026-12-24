// Le rejeu des choix des joueurs après une restauration (Juridique, docs/etape-6/rapports/restauration-choix-miroir-
// juridique.md, partie 2, ses huit conditions ; revue de code du lot 7, huitième tour, point 5). Une copie restaurée
// ramène ce que les joueurs avaient défait depuis : un appareil déconnecté redevient connecté, un appareil retiré
// reçoit de nouveau le message. Le rejeu des choix lit, sur la base perdue, les seuls numéros des lignes encore là, et
// supprime, dans la base restaurée, celles qui n'y sont plus ; il ne crée jamais rien.
//
// Chaque scène se joue avec une vraie sauvegarde et une vraie restauration (`pg_dump`, `pg_restore`), dans les deux
// modes, et le jeton d'un appareil se lit par le serveur, comme l'application le lit (la sonde de Dan, dans la revue).

import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash, randomUUID } from 'node:crypto';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, describe, test } from 'node:test';
import { enTransaction } from '../../src/base/connexion.ts';
import type { EnvoyeurApns } from '../../src/serveur/apns.ts';
import type { ModeRoles } from '../../src/serveur/config.ts';
import { b64url } from '../../src/serveur/crypto.ts';
import { horlogeReglable, instantParis } from '../../src/serveur/horloge.ts';
import { creerJournal } from '../../src/serveur/journal.ts';
import type { EnvoyeurWeb } from '../../src/serveur/message-web.ts';
import { creerPlanificateur } from '../../src/serveur/planificateur.ts';
import type { AvantDepart } from '../../src/serveur/routes/reglages.ts';
import {
  effacerLesCerclesDisparus, lireLesCerclesDeLaCopie, lireLesCerclesEnService, lireLesChoix, lireLesJournaux, rejouerLesChoix,
  rejouerLesDeparts, rejouerLesEffacements, toutDeconnecter, verifierLaRestauration, viserLesCerclesDisparus, type ChoixLus,
  type ListesDeLaRestauration,
} from '../../src/serveur/restauration.ts';
import { lireSession, ouvrirSession } from '../../src/serveur/sessions.ts';
import {
  baseDeTest, CLE_IDENTITES_TEST, CLE_REPONSES_TEST, commeJoueur, contenuPublic, creerCercle, entrer, inviter, JOURS, nouveauJoueur,
  type BaseDeTest, type Joueur,
} from './aides.ts';
import { fauxNavigateur } from './aides-porte-web.ts';
import { serveurDeTest, type ServeurDeTest } from './aides-serveur.ts';

const CLES = { CLE_REPONSES: b64url(CLE_REPONSES_TEST), CLE_IDENTITES: b64url(CLE_IDENTITES_TEST) };
/** Aucune manche dans ces bases : l'accroche des départs n'est jamais appelée. */
const jamais: AvantDepart = () => Promise.reject(new Error('jamais appelée'));
const AUCUN = { sessions: 0, abonnements: 0, abonnementsWeb: 0 };

for (const mode of ['roles', 'repli'] as ModeRoles[]) {
  describe(`Le rejeu des choix : les appareils déconnectés ou retirés depuis la copie (Juridique ; revue du huitième tour, point 5), mode « ${mode} »`, () => {
    let base: BaseDeTest;
    let s: ServeurDeTest;
    let dossier = '';
    let dan: Joueur;
    let eli: Joueur;
    const plusTard = instantParis(JOURS.mardi, 22, 0);
    const menage = () => base.module('menage');
    /** Un appareil de plus pour ce joueur : une vraie session, son jeton, et son numéro de ligne. */
    const appareil = async (j: Joueur) => {
      const jeton = await enTransaction(base.module('comptes'), {}, (c) =>
        ouvrirSession(c, s.config.secretSession as Buffer, j.id, new Date('2027-04-01T00:00:00Z')));
      const lue = await lireSession(base.module('comptes'), s.config.secretSession as Buffer, jeton, new Date());
      assert.ok(lue);
      return { jeton, session: lue.id };
    };
    /** Un abonnement d'Apple sur cette session : son numéro. */
    const abonner = async (j: Joueur, session: string) => {
      const id = randomUUID();
      await commeJoueur(base, j.id, (c) => c.query('INSERT INTO abonnement (id, joueur_id, session_id, jeton) VALUES ($1, $2, $3, $4)',
        [id, j.id, session, createHash('sha256').update(`appareil-${id}`).digest('hex')]));
      return id;
    };
    /** Ce que le serveur voit d'un jeton : « aucune », « provisoire » ou « compte ». */
    const etat = async (jeton: string) => {
      const r = await s.demande('GET', '/api/etat', { jeton });
      assert.equal(r.statut, 200, r.texte);
      return r.json.donnees.session as string;
    };
    const compter = async (table: string) => (await base.admin.query<{ n: number }>(`SELECT count(*)::int AS n FROM ${table}`)).rows[0]?.n;
    const existe = async (table: string, id: string) => (await base.admin.query(`SELECT 1 FROM ${table} WHERE id = $1`, [id])).rowCount === 1;
    /** Le pas 1, sur la base telle qu'elle est (la base perdue). */
    const pas1 = async (lecture?: Date) => ({
      journaux: await lireLesJournaux(base.module('proprietaire'), lecture), enService: await lireLesCerclesEnService(menage(), lecture),
      choix: await lireLesChoix(menage(), lecture),
    });

    before(async () => {
      base = await baseDeTest(mode);
      await contenuPublic(base);
      s = await serveurDeTest(base, instantParis(JOURS.mardi, 10, 0), CLES);
      dossier = mkdtempSync(join(tmpdir(), 'elenchos-lot7-choix-'));
      dan = await nouveauJoueur(base, 'Dan-C9', 'D');
      eli = await nouveauJoueur(base, 'Eli-C9', 'E');
      const cercle = await creerCercle(base, dan, 'Famille C9');
      await entrer(base, cercle, await inviter(base, cercle, dan), eli);
    });
    after(async () => {
      await s?.fin();
      await base?.fin();
      if (dossier !== '') rmSync(dossier, { recursive: true, force: true });
    });

    test('la sonde de Dan : après la copie, il se déconnecte d’un appareil, Apple refuse l’adresse d’un autre ; restaurée, la copie les ramène ; le rejeu des choix les retire, le jeton déconnecté n’ouvre plus rien, et rien n’est créé', async () => {
      const A = await appareil(dan); // déconnecté depuis la copie
      const abA = await abonner(dan, A.session);
      const B = await appareil(dan); // gardé, avec un navigateur abonné
      const nav = fauxNavigateur('C9Dan');
      const webB = randomUUID();
      await commeJoueur(base, dan.id, (c) => c.query(
        'INSERT INTO abonnement_web (id, joueur_id, session_id, jeton_web, cle_publique, cle_auth) VALUES ($1, $2, $3, $4, $5, $6)',
        [webB, dan.id, B.session, nav.chemin, nav.cles.p256dh, nav.cles.auth]));
      const C = await appareil(dan); // gardé ; Apple refuse son adresse depuis la copie
      const abC = await abonner(dan, C.session);
      const copie = join(dossier, 'sonde-dan.dump');
      execFileSync('pg_dump', ['--dbname', base.url, '--schema', base.schema, '--format', 'custom', '--file', copie]);

      // Depuis la copie : « Me déconnecter » sur A (sa session part, son abonnement avec elle) ; Apple refuse l'adresse
      // de C (l'envoi retire l'abonnement, comme planificateur.ts) ; un appareil D s'ouvre.
      const r = await s.demande('POST', '/api/deconnexion', { jeton: A.jeton, corps: {} });
      assert.deepEqual(r.json.donnees, { deconnecte: true }, r.texte);
      await enTransaction(base.module('envoi'), {}, (c) => c.query('DELETE FROM abonnement WHERE id = $1', [abC]));
      const D = await appareil(dan);
      assert.deepEqual([await etat(A.jeton), await existe('abonnement', abA)], ['aucune', false]);

      // Pas 1 : les deux journaux, la liste « en service », la liste des choix.
      const lu = await pas1();
      assert.deepEqual([lu.choix.sorte, lu.choix.nombre], ['choix', lu.choix.sessions.length + lu.choix.abonnements.length + lu.choix.abonnementsWeb.length]);
      assert.ok([B.session, C.session, D.session, dan.sessionId, eli.sessionId].every((k) => lu.choix.sessions.includes(k)));
      assert.ok(!lu.choix.sessions.includes(A.session) && !lu.choix.abonnements.includes(abA) && !lu.choix.abonnements.includes(abC));
      assert.ok(lu.choix.abonnementsWeb.includes(webB) && lu.choix.abonnements.includes(eli.abonnement));

      // Pas 2 : restaurer, puis les listes de la copie. La copie ramène A et l'abonnement de C (la sonde de la revue).
      await base.admin.query(`DROP SCHEMA ${base.schema} CASCADE`);
      execFileSync('pg_restore', ['--dbname', base.url, '--exit-on-error', copie]);
      const listes: ListesDeLaRestauration = { ...lu, ...(await lireLesCerclesDeLaCopie(menage())) };
      assert.deepEqual([await etat(A.jeton), await existe('abonnement', abA), await existe('abonnement', abC), await etat(D.jeton)],
        ['compte', true, true, 'aucune'], 'restaurée : A redevient connecté, C de nouveau abonné ; D, ouvert depuis, n’existe pas');

      // Pas 3 : les deux rejeux (rien à rejouer ici), l'effacement des cercles disparus (rien), puis le rejeu des choix.
      assert.deepEqual(await rejouerLesEffacements(menage(), lu.journaux.effacements, plusTard, lu.enService), []);
      assert.deepEqual(await rejouerLesDeparts({ jeu: base.module('jeu'), menage: menage() }, lu.journaux.departs, plusTard, lu.enService, jamais),
        { refaits: 0, cerclesEffaces: 0 });
      const p = await viserLesCerclesDisparus(menage(), listes);
      assert.equal(await effacerLesCerclesDisparus(menage(), { ...listes, confirmes: p.vises }, plusTard), 0);
      const tot = await verifierLaRestauration(menage(), listes);
      assert.deepEqual([tot.ok, tot.sessionsHorsChoix, tot.abonnementsHorsChoix], [false, 1, 2], 'avant le rejeu des choix, la vérification le dit');
      assert.deepEqual(await rejouerLesChoix(menage(), listes, plusTard), { sessions: 1, abonnements: 2, abonnementsWeb: 0 });

      // Le jeton de l'appareil déconnecté n'ouvre plus rien ; B et C restent connectés, C sans abonnement ; D n'est pas
      // recréé : un seul sens, supprimer.
      assert.deepEqual([await etat(A.jeton), await etat(B.jeton), await etat(C.jeton), await etat(D.jeton)], ['aucune', 'compte', 'compte', 'aucune']);
      assert.deepEqual([await existe('abonnement', abA), await existe('abonnement', abC), await existe('abonnement_web', webB),
        await existe('abonnement', eli.abonnement)], [false, false, true, true]);
      assert.deepEqual(await verifierLaRestauration(menage(), listes), {
        ok: true, effacesPasEnOrdre: 0, departsPasFaits: 0, revenusVides: [], videsDeLaCopieHorsService: [], habitesHorsService: [],
        effacesEnService: [], sessionsHorsChoix: 0, abonnementsHorsChoix: 0,
      });
      assert.deepEqual(await rejouerLesChoix(menage(), listes, plusTard), AUCUN, 'rejoué, sans effet');
    });

    test('la liste des choix coupée, recomptée, passée d’une partie à l’autre, redatée, échangée, mal recopiée, absente, ou lue hors du pas 1 : refusée par le rejeu, le passage à blanc et la vérification ; rien n’est supprimé', async () => {
      const lu = await pas1();
      const copie = await lireLesCerclesDeLaCopie(menage());
      const neuf = await appareil(eli); // né « dans la copie seule » : un vrai rejeu le supprimerait
      const C = lu.choix;
      const sans = C.sessions.slice(1);
      const fausses: [unknown, RegExp][] = [
        [{ ...C, sessions: sans }, /la liste des choix annonce \d+ numéros et en contient \d+ : a-t-elle été coupée/],
        [{ ...C, sessions: sans, nombre: C.nombre - 1 }, /la liste des choix ne correspond plus à son empreinte/],
        [{ ...C, sessions: sans, abonnements: [...C.abonnements, C.sessions[0]] }, /la liste des choix ne correspond plus à son empreinte/],
        [{ ...C, lecture: new Date(Date.parse(C.lecture) + 1).toISOString() }, /la liste des choix ne correspond plus à son empreinte/],
        [{ ...C, sorte: 'en_service' }, /la liste des choix attendue, une liste « en_service » reçue : deux listes ont-elles été échangées/],
        [lu.enService, /la liste des choix n’a pas la forme d’une liste étiquetée/],
        [{ ...C, sessions: C.sessions.map((k, i) => (i === 0 ? k.toUpperCase() : k)) }, /la liste des choix contient un numéro qui n’a pas la forme d’un identifiant/],
        [{ ...C, sessions: [...C.sessions, C.sessions[0]], nombre: C.nombre + 1 }, /la liste des choix contient deux fois le même numéro/],
        [undefined, /la liste des choix n’est pas une liste étiquetée/],
        [await lireLesChoix(menage(), new Date(Date.parse(copie.habites.lecture) + 1)), /la lecture de la liste des choix \(.+\) suit celle des listes de la copie/],
        [await lireLesChoix(menage(), new Date(Date.parse(copie.habites.lecture) - 2 * 3_600_000 - 1)), /la lecture de la liste des choix \(.+\) précède de plus de deux heures/],
      ];
      for (const [choix, motif] of fausses) {
        const l = { ...lu, ...copie, choix: choix as ChoixLus };
        await assert.rejects(rejouerLesChoix(menage(), l, plusTard), motif, 'rejeu des choix');
        await assert.rejects(viserLesCerclesDisparus(menage(), l), motif, 'passage à blanc');
        await assert.rejects(verifierLaRestauration(menage(), l), motif, 'vérification');
      }
      assert.equal(await etat(neuf.jeton), 'compte', 'rien n’est supprimé');
      // Les bonnes listes passent : la session née après le pas 1 part.
      assert.deepEqual(await rejouerLesChoix(menage(), { ...lu, ...copie }, plusTard), { sessions: 1, abonnements: 0, abonnementsWeb: 0 });
      assert.equal(await etat(neuf.jeton), 'aucune');
    });

    test('le rejeu des choix vient après les deux rejeux : un départ pas encore refait, refusé, rien n’est supprimé ; sous un autre module que le ménage, la lecture, le rejeu et le repli lèvent une erreur', async () => {
      const place = (await base.admin.query<{ id: string; cercle_id: string }>('SELECT id, cercle_id FROM membre WHERE joueur_id = $1', [eli.id])).rows[0];
      assert.ok(place);
      await base.admin.query('INSERT INTO depart (membre_id, joueur_id, cercle_id, parti_le) VALUES ($1, $2, $3, $4)', [place.id, eli.id, place.cercle_id, JOURS.mardi]);
      try {
        const lu = await pas1();
        const copie = await lireLesCerclesDeLaCopie(menage());
        const neuf = await appareil(eli);
        await assert.rejects(rejouerLesChoix(menage(), { ...lu, ...copie }, plusTard),
          /les rejeux ne sont pas faits en entier \(0 joueurs à effacer, 1 départs à refaire\) : le rejeu des choix vient après eux/);
        assert.equal(await etat(neuf.jeton), 'compte', 'rien n’est supprimé');
        for (const m of ['jeu', 'comptes', 'envoi'] as const) {
          await assert.rejects(lireLesChoix(base.module(m)), /sous le module du ménage/, m);
          await assert.rejects(rejouerLesChoix(base.module(m), { ...lu, ...copie }, plusTard), /sous le module du ménage/, m);
          await assert.rejects(toutDeconnecter(base.module(m)), /sous le module du ménage/, m);
        }
        assert.equal(await etat(neuf.jeton), 'compte');
      } finally {
        await base.admin.query('DELETE FROM depart WHERE membre_id = $1', [place.id]);
      }
    });

    test('Back-end : la liste ne porte que des numéros ; un numéro de session n’ouvre aucune session ; un numéro d’abonnement n’envoie aucun message', async () => {
      const A = await appareil(dan);
      const abA = await abonner(dan, A.session);
      const choix = await lireLesChoix(menage());
      const texte = JSON.stringify(choix);
      assert.deepEqual(Object.keys(choix).sort(), ['abonnements', 'abonnementsWeb', 'empreinte', 'lecture', 'nombre', 'sessions', 'sorte']);
      // Aucun secret de la base : ni l'empreinte d'un jeton, ni une adresse d'envoi, ni une clé, ni un pseudo, ni un jeton.
      const valeurs = async (sql: string) => (await base.admin.query<{ v: string }>(sql)).rows.map((l) => l.v).filter((v) => v !== null);
      const secrets = [
        ...await valeurs('SELECT empreinte AS v FROM session'), ...await valeurs('SELECT jeton AS v FROM abonnement'),
        ...await valeurs('SELECT jeton_web AS v FROM abonnement_web'), ...await valeurs('SELECT cle_publique AS v FROM abonnement_web'),
        ...await valeurs('SELECT cle_auth AS v FROM abonnement_web'), ...await valeurs('SELECT pseudo AS v FROM joueur'),
        ...await valeurs('SELECT empreinte AS v FROM identite'), A.jeton,
      ];
      assert.ok(secrets.length >= 8);
      for (const v of secrets) assert.ok(!texte.includes(v), `la liste ne contient pas ${v.slice(0, 6)}…`);
      // Un numéro de session présenté comme un jeton : rien ne s'ouvre, sous aucune forme.
      assert.ok(choix.sessions.includes(A.session));
      for (const forme of [A.session, A.session.replaceAll('-', ''), b64url(Buffer.from(A.session.replaceAll('-', ''), 'hex'))]) {
        assert.equal(await etat(forme), 'aucune', forme);
        assert.equal(await lireSession(base.module('comptes'), s.config.secretSession as Buffer, forme, new Date()), null);
      }
      assert.equal(await etat(A.jeton), 'compte', 'le vrai jeton, lui, ouvre la session');
      // Le message de 18h part vers l'adresse de chaque abonnement (une autre colonne, absente de la liste), jamais vers
      // son numéro : ce que les envoyeurs reçoivent ne contient aucun numéro de la liste.
      const recu: string[] = [];
      const apple: EnvoyeurApns = { async envoyer(j, ...reste) { recu.push(JSON.stringify([j, ...reste])); return { statut: 200, raison: null, retirer: false }; }, fermer() {} };
      const web: EnvoyeurWeb = { async envoyer(ab, ...reste) { recu.push(JSON.stringify([ab, ...reste])); return { statut: 201, raison: null, retirer: false }; } };
      const p = creerPlanificateur({
        pools: { envoi: base.module('envoi'), menage: menage() }, envoyeur: apple, web: { envoyeur: web, adressePublique: s.config.adressePublique },
        horloge: horlogeReglable(instantParis(JOURS.mardi, 18, 0)), journal: creerJournal(() => {}),
      });
      await p.tic();
      await p.attendreLeWeb();
      const adresseDeA = (await base.admin.query<{ jeton: string }>('SELECT jeton FROM abonnement WHERE id = $1', [abA])).rows[0]?.jeton as string;
      assert.ok(recu.some((x) => x.includes(adresseDeA)), 'le message de A est parti, vers son adresse');
      for (const id of [...choix.abonnements, ...choix.abonnementsWeb, ...choix.sessions]) assert.ok(!recu.some((x) => x.includes(id)), id);
    });

    test('le repli « tout déconnecter », décision du porteur : plus aucune session, plus aucun abonnement ; aucun jeton n’ouvre plus rien', async () => {
      const A = await appareil(eli);
      assert.equal(await etat(A.jeton), 'compte');
      assert.ok((await compter('session')) as number > 0 && (await compter('abonnement')) as number > 0);
      assert.ok((await toutDeconnecter(menage())) > 0);
      assert.deepEqual([await compter('session'), await compter('abonnement'), await compter('abonnement_web')], [0, 0, 0]);
      assert.equal(await etat(A.jeton), 'aucune');
    });
  });
}

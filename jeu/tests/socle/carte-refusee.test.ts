// La nouvelle carte d'accord, montrée et pas acceptée : pas de message de 18h (lot 7, troisième tour ; Juridique,
// docs/etape-6/rapports/message-18h-refus-carte-juridique.md, point 3, et carte-refusee-compte-sans-accord-juridique.md ;
// décidé par délégation). Par les vraies routes, chacun avec sa contre-épreuve (rapport du troisième tour) :
// - la carte jamais montrée : le message part, accord périmé ou non ;
// - la carte montrée (`POST /api/vu { objet: 'carte' }`), puis 18h : rien, ni par Apple ni par le web ; l'abonnement
//   reste ; le fichier « Emporter mes données » nomme la marque ;
// - l'accord le lendemain : la marque part dans sa transaction, et le message revient le soir même ;
// - une marque restée alors que l'accord est à jour ne retient rien (les deux conditions) ;
// - deux comptes sur un même téléphone : celui qui a refusé ne reçoit rien, l'autre reçoit le sien ;
// - jamais sans accord antérieur, jamais pour un joueur provisoire, jamais sans session : un nouvel entrant qui voit la
//   carte et la refuse ne laisse rien en base ;
// - un accord donné au même instant sur un autre appareil : la marque ne reste jamais après lui ;
// - « Tout effacer » emporte la marque (Juridique, docs/etape-6/rapports/lot7-tour3-mots-juridique.md, point 3 : la
//   phrase du contrat le dit).
// Le message d'arrivée, retenu de même (plus bas, second bloc) : par Apple, par le web, l'annonce servie après l'accord
// sans message renvoyé, un accord en cours au moment d'une arrivée.
// Les Réglages (troisième bloc) : `carteRefusee` suit la règle du filtre dans les quatre cas ; la marque renvoyée,
// même plusieurs fois à la fois, reste une seule ligne.
// Les envois retenus par une coupure, revus à la réouverture : coupure.test.ts. Joueurs et cercles inventés.

import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { after, before, describe, test } from 'node:test';
import { CARTE } from '../../src/base/carte.ts';
import { enTransaction } from '../../src/base/connexion.ts';
import { restesDuJoueur } from '../../src/base/effacement.ts';
import type { ModeRoles } from '../../src/serveur/config.ts';
import { composerLaCarte, enregistrerLaCarte } from '../../src/serveur/accord.ts';
import type { EnvoyeurApns } from '../../src/serveur/apns.ts';
import { b64url } from '../../src/serveur/crypto.ts';
import { horlogeReglable, instantParis } from '../../src/serveur/horloge.ts';
import { creerJournal } from '../../src/serveur/journal.ts';
import type { EnvoyeurWeb } from '../../src/serveur/message-web.ts';
import { creerPlanificateur } from '../../src/serveur/planificateur.ts';
import { creerCercles, insererPlace } from '../../src/serveur/routes/cercles.ts';
import { ouvrirSession } from '../../src/serveur/sessions.ts';
import type { ContexteAvecSession } from '../../src/serveur/transaction.ts';
import {
  baseDeTest, CLE_IDENTITES_TEST, CLE_REPONSES_TEST, commeJoueur, contenuPublic, creerCercle, inviter, JOURS, nouveauJoueur, toutLeContenu,
  type BaseDeTest, type Cercle, type Invitation, type Joueur,
} from './aides.ts';
import { fauxNavigateur } from './aides-porte-web.ts';
import { avecSaRevelation, serveurDeTest, type ServeurDeTest } from './aides-serveur.ts';

const RESPONSABLE = 'Prénom Testeur-K3';
const CLES = { CLE_REPONSES: b64url(CLE_REPONSES_TEST), CLE_IDENTITES: b64url(CLE_IDENTITES_TEST), RESPONSABLE };
const JEUDI = '2026-10-22';
const VENDREDI = '2026-10-23';
const NOMS = ['Olga', 'Bruno', 'Carl', 'Dana', 'Eli', 'Fanny', 'Gus'] as const;
type Nom = (typeof NOMS)[number];

for (const mode of ['roles', 'repli'] as ModeRoles[]) {
  describe(`La nouvelle carte d’accord, montrée et pas acceptée : pas de message de 18h, mode « ${mode} »`, () => {
    let base: BaseDeTest;
    let s: ServeurDeTest;
    const J = {} as Record<Nom, Joueur>;
    const chemins = new Map<string, Nom>(); // chemin du navigateur abonné → joueur
    const jeton = (j: Joueur) => enTransaction(base.module('comptes'), {}, (c) =>
      ouvrirSession(c, s.config.secretSession as Buffer, j.id, new Date('2027-03-01T00:00:00Z')));
    const nomDe = (id: string) => (NOMS.find((n) => J[n].id === id) ?? id) as Nom;
    const marques = async (j: Joueur) =>
      (await base.admin.query("SELECT 1 FROM vu WHERE joueur_id = $1 AND objet = 'carte'", [j.id])).rowCount;
    const voir = async (j: Joueur | null) => s.demande('POST', '/api/vu',
      { ...(j === null ? {} : { jeton: await jeton(j) }), corps: { objet: 'carte', cercle: null } });

    /** Le planificateur à 18h ce jour-là, avec deux faux envoyeurs : à qui le message est parti, par Apple (d'après les
     *  envois rangés, par abonnement : deux comptes sur un même téléphone se distinguent) et par le web. */
    const soir = async (jour: string) => {
      const web: string[] = [];
      const envoyeur: EnvoyeurApns = { async envoyer() { return { statut: 200, raison: null, retirer: false }; }, fermer() {} };
      const navigateurs: EnvoyeurWeb = { async envoyer(ab) { web.push(ab.jetonWeb); return { statut: 201, raison: null, retirer: false }; } };
      const p = creerPlanificateur({
        pools: { envoi: base.module('envoi'), menage: base.module('menage') }, envoyeur,
        web: { envoyeur: navigateurs, adressePublique: s.config.adressePublique },
        horloge: horlogeReglable(instantParis(jour, 18, 0)), journal: creerJournal(() => {}),
      });
      await p.tic();
      await p.attendreLeWeb();
      const apple = (await base.admin.query<{ joueur_id: string }>(
        `SELECT a.joueur_id FROM envoi e JOIN abonnement a ON a.id = e.abonnement_id WHERE e.jour = $1 AND e.sorte = 'soir'`, [jour])).rows;
      return { apple: apple.map((r) => nomDe(r.joueur_id)).sort(), web: web.map((w) => chemins.get(w) as Nom).sort() };
    };

    before(async () => {
      base = await baseDeTest(mode);
      await contenuPublic(base);
      s = await serveurDeTest(base, instantParis(JOURS.lundi, 10, 0), CLES);
      for (const nom of NOMS) J[nom] = await nouveauJoueur(base, `${nom}-K3`, nom[0] as string);
      // « Famille » : tous sauf Gus, qui n'a pas de cercle (un compte sans accord, plus bas, n'a pas besoin d'en avoir).
      const famille = await creerCercle(base, J.Olga, 'Famille-K3');
      for (const nom of ['Bruno', 'Carl', 'Dana', 'Eli', 'Fanny'] as const) {
        await base.admin.query(`INSERT INTO membre (id, cercle_id, joueur_id, rond, createur, arrive_le) VALUES (gen_random_uuid(), $1, $2, $3, false, now())`,
          [famille.id, J[nom].id, J[nom].rond]);
      }
      // Olga, Bruno, Carl ont aussi un navigateur abonné (la porte web).
      for (const nom of ['Olga', 'Bruno', 'Carl'] as const) {
        const nav = fauxNavigateur(`K3${nom}`);
        chemins.set(nav.chemin, nom);
        await commeJoueur(base, J[nom].id, (c) => c.query(
          'INSERT INTO abonnement_web (id, joueur_id, session_id, jeton_web, cle_publique, cle_auth) VALUES ($1, $2, $3, $4, $5, $6)',
          [randomUUID(), J[nom].id, J[nom].sessionId, nav.chemin, nav.cles.p256dh, nav.cles.auth]));
      }
      // Dana et Eli : deux comptes sur un même téléphone (le même jeton d'appareil). L'abonnement de Dana vient en
      // premier dans l'ordre où le planificateur en garde un par appareil.
      await base.admin.query('UPDATE abonnement SET id = $2, jeton = $3 WHERE id = $1', [J.Dana.abonnement, '00000000-0000-4000-8000-000000000001', J.Dana.jeton]);
      await base.admin.query('UPDATE abonnement SET id = $2, jeton = $3 WHERE id = $1', [J.Eli.abonnement, 'ffffffff-ffff-4fff-bfff-ffffffffffff', J.Dana.jeton]);
      // La nouvelle carte : celle que le serveur sert, rangée après la première. L'accord de chacun n'est plus à jour.
      assert.equal(await enregistrerLaCarte(base.module('proprietaire'), composerLaCarte(RESPONSABLE)), 2);
    });
    after(async () => {
      await s?.fin();
      await base?.fin();
    });

    test('la carte jamais montrée : le message part à chacun, accord périmé ou non ; un message par téléphone', async () => {
      const e = await s.demande('GET', '/api/etat', { jeton: await jeton(J.Olga) });
      assert.equal(e.json.donnees.accordAJour, false, 'l’accord d’Olga n’est plus à jour');
      assert.deepEqual(await soir(JOURS.lundi), { apple: ['Bruno', 'Carl', 'Dana', 'Fanny', 'Olga'], web: ['Bruno', 'Carl', 'Olga'] });
    });

    test('Olga voit la carte et ne l’accepte pas : à 18h, rien pour elle, ni par Apple ni par le web ; ses abonnements restent ; son fichier nomme la marque', async () => {
      assert.equal((await s.demande('GET', '/api/accord', { jeton: await jeton(J.Olga) })).statut, 200);
      assert.deepEqual((await voir(J.Olga)).json.donnees, { note: true });
      assert.deepEqual((await voir(J.Olga)).json.donnees, { note: true }, 'rejouée, sans effet');
      assert.equal(await marques(J.Olga), 1);
      assert.deepEqual(await soir(JOURS.mardi), { apple: ['Bruno', 'Carl', 'Dana', 'Fanny'], web: ['Bruno', 'Carl'] });
      assert.equal((await base.admin.query('SELECT 1 FROM abonnement WHERE joueur_id = $1', [J.Olga.id])).rowCount, 1);
      assert.equal((await base.admin.query('SELECT 1 FROM abonnement_web WHERE joueur_id = $1', [J.Olga.id])).rowCount, 1);
      const f = await s.demande('GET', '/api/reglages/donnees', { jeton: await jeton(J.Olga) });
      const fichier = JSON.parse(f.json.donnees.contenu) as { deja_vu: unknown[] };
      assert.ok(fichier.deja_vu.some((v) => JSON.stringify(v) === JSON.stringify(
        { quoi: 'une nouvelle carte d’accord, montrée sans être acceptée', jour: null, cercle: null })), JSON.stringify(fichier.deja_vu));
    });

    test('Olga accepte le lendemain : la marque part dans la transaction de l’accord, et le message revient le soir même', async () => {
      s.horloge.regler(instantParis(JOURS.mercredi, 10, 0));
      const carte = (await s.demande('GET', '/api/accord', { jeton: await jeton(J.Olga) })).json.donnees as { version: string; empreinte: string };
      const r = await s.demande('POST', '/api/accord', {
        jeton: await jeton(J.Olga), corps: { version: carte.version, empreinte: carte.empreinte, quinzeAnsEtPlus: true, jeton: null } });
      assert.deepEqual(r.json.donnees, { jeton: null }, r.texte);
      assert.equal(await marques(J.Olga), 0, 'la marque est partie avec l’accord');
      assert.equal((await voir(J.Olga)).json.erreur, 'introuvable', 'accord à jour : plus rien à noter');
      assert.deepEqual(await soir(JOURS.mercredi), { apple: ['Bruno', 'Carl', 'Dana', 'Fanny', 'Olga'], web: ['Bruno', 'Carl', 'Olga'] });
    });

    test('une marque restée alors que l’accord est à jour ne retient pas le message : il faut la marque ET un accord périmé', async () => {
      // Une marque qu'aucun chemin ne laisse (le déclencheur l'efface à l'accord), posée ici à la main : le filtre du
      // soir ne se fie pas à elle seule.
      await base.admin.query("INSERT INTO vu (joueur_id, objet) VALUES ($1, 'carte')", [J.Olga.id]);
      assert.deepEqual((await soir(JEUDI)).apple.includes('Olga'), true);
      await base.admin.query("DELETE FROM vu WHERE joueur_id = $1 AND objet = 'carte'", [J.Olga.id]);
    });

    test('deux comptes sur un même téléphone : Dana voit la carte et refuse, Eli reçoit son message sur ce téléphone', async () => {
      assert.deepEqual((await voir(J.Dana)).json.donnees, { note: true });
      const r = await soir(VENDREDI);
      assert.ok(!r.apple.includes('Dana'), JSON.stringify(r));
      assert.ok(r.apple.includes('Eli'), `le téléphone reçoit le message d’Eli : ${JSON.stringify(r)}`);
    });

    test('jamais sans accord antérieur, jamais pour un joueur provisoire, jamais sans session : rien n’est noté', async () => {
      // Gus : un compte sans aucun accord.
      await base.admin.query('DELETE FROM consentement WHERE joueur_id = $1', [J.Gus.id]);
      assert.equal((await voir(J.Gus)).json.erreur, 'introuvable');
      assert.equal(await marques(J.Gus), 0);
      // Fanny, un temps joueur provisoire (sans cercle, comme tout joueur provisoire), son accord périmé.
      await base.admin.query('DELETE FROM membre WHERE joueur_id = $1', [J.Fanny.id]);
      await base.admin.query("UPDATE joueur SET etat = 'provisoire' WHERE id = $1", [J.Fanny.id]);
      assert.equal((await voir(J.Fanny)).json.erreur, 'introuvable');
      assert.equal(await marques(J.Fanny), 0);
    });

    test('un nouvel entrant voit la carte et la refuse : rien n’est gardé de lui, aucune marque n’est posée', async () => {
      const tables = Object.keys(CARTE);
      const avant = await toutLeContenu(base, tables);
      const carte = await s.demande('GET', '/api/accord', {});
      assert.equal(carte.statut, 200, carte.texte);
      // « Non merci » : l'écran n'envoie rien ; et si un écran notait la carte quand même, sans session, rien ne s'écrit.
      const r = await voir(null);
      assert.equal(r.json.erreur, 'non_connecte', r.texte);
      assert.equal(await toutLeContenu(base, tables), avant, 'la base n’a pas changé');
    });

    test('un accord donné au même instant sur un autre appareil : la carte notée attend l’accord, et ne laisse aucune marque après lui', async () => {
      // Carl donne son accord sur un appareil (la transaction n'est pas encore validée) pendant qu'un autre montre la carte.
      let note: Promise<Awaited<ReturnType<typeof voir>>> | null = null;
      let reponduAvant = false;
      await commeJoueur(base, J.Carl.id, async (c) => {
        await c.query('INSERT INTO consentement (id, joueur_id, version, donne_le, quinze_ans_et_plus) VALUES ($1, $2, 2, $3, true)',
          [randomUUID(), J.Carl.id, instantParis(JOURS.mercredi, 9, 0)]);
        note = voir(J.Carl);
        void note.then(() => { reponduAvant = true; });
        await new Promise((fin) => setTimeout(fin, 400));
      });
      assert.equal(reponduAvant, false, 'la carte notée attend l’accord');
      assert.equal((await (note as unknown as Promise<Awaited<ReturnType<typeof voir>>>)).json.erreur, 'introuvable');
      assert.equal(await marques(J.Carl), 0);
    });

    test('Bruno voit la carte, ne l’accepte pas, puis efface tout : la marque part avec son compte, il ne reste rien de lui', async () => {
      assert.deepEqual((await voir(J.Bruno)).json.donnees, { note: true });
      assert.equal(await marques(J.Bruno), 1);
      // « Tout effacer » ne demande pas l'accord (CONTRAT.md, 2.3, écart 7) : un compte bloqué devant la carte peut partir.
      const r = await s.demande('POST', '/api/tout-effacer', { jeton: await jeton(J.Bruno), corps: { confirmation: 'tout-effacer', apple: null } });
      assert.equal(r.json.donnees?.efface, true, r.texte);
      assert.equal(await marques(J.Bruno), 0, 'la marque est partie');
      assert.deepEqual(await restesDuJoueur(base.module('menage'), J.Bruno.id), []);
    });

    // « Quitter » devant la carte (revue de la première partie de l'intégration 3) : aucune garde commune ne refuse les
    // routes à qui n'a pas accepté la nouvelle carte. Seule une réponse la demande (`accord_requis`, routes/repondre.ts et
    // routes/entree.ts, P-34) ; partir d'un cercle, comme « Tout effacer », ne la demande pas.
    test('Dana a vu la carte sans l’accepter : répondre lui est refusé (`accord_requis`), quitter « Famille » non ; la marque reste', async () => {
      s.horloge.regler(instantParis(JOURS.mercredi, 11, 0));
      const jetonDana = await jeton(J.Dana);
      assert.equal(await marques(J.Dana), 1, 'la carte vue, pas acceptée');
      assert.equal((await s.demande('GET', '/api/reglages', { jeton: jetonDana })).json.donnees?.carteRefusee, true);
      const r = await s.demande('POST', '/api/repondre', { jeton: jetonDana, corps: { texte: 'T06', position: 2, raison: 'aucune' } });
      assert.deepEqual([r.statut, r.json.erreur], [409, 'accord_requis']);
      const cercle = (await base.admin.query<{ id: string }>('SELECT cercle_id AS id FROM membre WHERE joueur_id = $1', [J.Dana.id])).rows;
      assert.equal(cercle.length, 1);
      const q = await s.demande('POST', '/api/cercle/quitter', { jeton: jetonDana, corps: { cercle: (cercle[0] as { id: string }).id, confirmation: 'quitter' } });
      assert.deepEqual([q.statut, q.json.donnees], [200, { quitte: true }], q.texte);
      assert.equal((await base.admin.query('SELECT 1 FROM membre WHERE joueur_id = $1', [J.Dana.id])).rowCount, 0);
      assert.equal(await marques(J.Dana), 1, 'la marque reste : son accord n’est toujours pas à jour');
    });
  });
}

// Le message d'arrivée suit la même marque (Juridique, docs/etape-6/rapports/message-arrivee-carte-refusee-juridique.md ;
// décidé par délégation ; CONTRAT.md, 2.3 et 2.7) : l'invitant qui a vu la nouvelle carte sans l'accepter ne reçoit pas
// le message d'arrivée, ni par Apple ni par le web ; l'annonce, elle, l'attend à l'écran tant que le score est gardé
// (au plus 7 jours après la liaison du lien), et le message n'est pas renvoyé. L'entrée de l'invité se fait comme dans cercles.test.ts : le lien lié, sa place, le score de son
// défi, puis l'accroche de l'arrivée dans la même transaction, et le message après, par deux faux envoyeurs.
// Chaque test a ses propres invitants, cercles et invités, et ne lit que leurs messages : il passe seul, dans n'importe
// quel ordre (revue de code du quatrième tour, remarque des tests enchaînés).
const NOMS_K4 = ['Ida', 'Jo', 'Lea', 'Max', 'Ada', 'Bob', 'Cleo', 'Dan', 'Eva', 'Finn', 'Noe', 'Kim'] as const;
type NomK4 = (typeof NOMS_K4)[number];
const INVITANTS_K4 = [['Ida', 'Atelier K4'], ['Lea', 'Chorale K4'], ['Ada', 'Jardin K4'], ['Cleo', 'Lavoir K4'],
  ['Eva', 'Moulin K4'], ['Noe', 'Verger K4']] as const;
type InvitantK4 = (typeof INVITANTS_K4)[number][0];

for (const mode of ['roles', 'repli'] as ModeRoles[]) {
  describe(`La nouvelle carte d’accord, montrée et pas acceptée : pas de message d’arrivée, mode « ${mode} »`, () => {
    let base: BaseDeTest;
    let s: ServeurDeTest;
    let cercles: ReturnType<typeof creerCercles>;
    const J = {} as Record<NomK4, Joueur>;
    const C = {} as Record<InvitantK4, Cercle>;
    const L = {} as Record<InvitantK4, Invitation>;
    const chemins = new Map<string, NomK4>(); // chemin du navigateur abonné → joueur
    const apple: NomK4[] = [];
    const web: NomK4[] = [];
    const journal: string[] = [];
    const jeton = (j: Joueur) => enTransaction(base.module('comptes'), {}, (c) =>
      ouvrirSession(c, s.config.secretSession as Buffer, j.id, new Date('2027-03-01T00:00:00Z')));
    const voir = async (j: Joueur) => s.demande('POST', '/api/vu', { jeton: await jeton(j), corps: { objet: 'carte', cercle: null } });
    const marques = async (j: Joueur) =>
      (await base.admin.query("SELECT 1 FROM vu WHERE joueur_id = $1 AND objet = 'carte'", [j.id])).rowCount;
    /** Les messages d'arrivée partis vers ces invitants seulement, par voie : envoyés (les faux envoyeurs) et rangés en
     *  base, au nom de leur destinataire. */
    const arrivees = async (...noms: InvitantK4[]) => {
      const a = await base.admin.query<{ j: string }>(
        "SELECT a.joueur_id AS j FROM envoi e JOIN abonnement a ON a.id = e.abonnement_id WHERE e.sorte = 'arrivee' AND a.joueur_id = ANY ($1)",
        [noms.map((n) => J[n].id)]);
      const w = await base.admin.query<{ j: string }>(
        `SELECT a.joueur_id AS j FROM envoi_web e JOIN abonnement_web a ON a.id = e.abonnement_web_id
          WHERE e.sorte = 'arrivee' AND a.joueur_id = ANY ($1)`, [noms.map((n) => J[n].id)]);
      const nom = (id: string) => NOMS_K4.find((n) => J[n].id === id) as NomK4;
      const parmi = (l: NomK4[]) => l.filter((n) => (noms as readonly NomK4[]).includes(n)).sort();
      return {
        envoyes: { apple: parmi(apple), web: parmi(web) },
        ranges: { apple: a.rows.map((l) => nom(l.j)).sort(), web: w.rows.map((l) => nom(l.j)).sort() },
      };
    };
    /** L'entrée de l'invité par le lien, à cet instant, puis le message d'arrivée. Rend l'annonce notée. */
    const entrer = async (invite: Joueur, cercle: Cercle, lien: Invitation, instant: Date) => {
      const ctx: ContexteAvecSession = { maintenant: instant, lecture: false,
        session: { id: randomUUID(), joueur: invite.id, etat: 'compte', expireLe: new Date('2027-03-01T00:00:00Z') } };
      const annonce = await commeJoueur(base, invite.id, async (c) => {
        const inv = (await c.query<{ id: string }>(
          `UPDATE invitation SET invite_joueur_id = $1, lie_le = instant_du_jeu(), score_entree = 2
            WHERE empreinte_jeton = $2 AND lie_le IS NULL RETURNING id`, [invite.id, lien.jeton])).rows[0];
        assert.ok(inv, 'le lien existe et n’a pas servi');
        const { membre } = await insererPlace(c, { cercle: cercle.id, joueur: invite.id, pseudo: invite.pseudo, createur: false });
        return cercles.arrivee.noter(c, ctx, { invitation: inv.id, membre });
      }, lien.jeton, instant);
      assert.ok(annonce, 'l’arrivée est annoncée à l’invitant');
      await cercles.arrivee.envoyer(annonce, instant);
      return annonce;
    };
    const accepter = async (j: Joueur) => {
      const carte = (await s.demande('GET', '/api/accord', { jeton: await jeton(j) })).json.donnees as { version: string; empreinte: string };
      const r = await s.demande('POST', '/api/accord', {
        jeton: await jeton(j), corps: { version: carte.version, empreinte: carte.empreinte, quinzeAnsEtPlus: true, jeton: null } });
      assert.deepEqual(r.json.donnees, { jeton: null }, r.texte);
    };

    before(async () => {
      base = await baseDeTest(mode);
      await contenuPublic(base);
      s = await serveurDeTest(base, instantParis(JOURS.lundi, 10, 0), CLES);
      for (const nom of NOMS_K4) J[nom] = await nouveauJoueur(base, `${nom}-K4`, nom[0] as string);
      // Six invitants, chacun son cercle et son lien, avant la nouvelle carte ; chacun a aussi un navigateur abonné.
      for (const [nom, cercle] of INVITANTS_K4) {
        C[nom] = await creerCercle(base, J[nom], cercle);
        L[nom] = await inviter(base, C[nom], J[nom]);
        const nav = fauxNavigateur(`K4${nom}`);
        chemins.set(nav.chemin, nom);
        await commeJoueur(base, J[nom].id, (c) => c.query(
          'INSERT INTO abonnement_web (id, joueur_id, session_id, jeton_web, cle_publique, cle_auth) VALUES ($1, $2, $3, $4, $5, $6)',
          [randomUUID(), J[nom].id, J[nom].sessionId, nav.chemin, nav.cles.p256dh, nav.cles.auth]));
      }
      // La nouvelle carte : l'accord de chacun n'est plus à jour.
      assert.equal(await enregistrerLaCarte(base.module('proprietaire'), composerLaCarte(RESPONSABLE)), 2);
      const envoyeur: EnvoyeurApns = {
        async envoyer(jetonAppareil) {
          apple.push(NOMS_K4.find((n) => J[n].jeton === jetonAppareil) as NomK4);
          return { statut: 200, raison: null, retirer: false };
        },
        fermer() {},
      };
      const navigateurs: EnvoyeurWeb = {
        async envoyer(ab) { web.push(chemins.get(ab.jetonWeb) as NomK4); return { statut: 201, raison: null, retirer: false }; },
      };
      cercles = avecSaRevelation(creerCercles, {
        pools: { jeu: base.module('jeu'), comptes: base.module('comptes'), envoi: base.module('envoi') },
        config: { ...s.config, voieWeb: true }, verificateur: null, journal: creerJournal((t) => journal.push(t)),
        envoyeur, envoyeurWeb: navigateurs, gardeDesBadges: null, estCoupe: () => false,
      });
    });
    after(async () => {
      await s?.fin();
      await base?.fin();
    });

    test('par Apple : Ida a vu la carte sans l’accepter, Jo entre dans son cercle, aucun message ne part vers elle ; Lea, accord périmé mais carte jamais montrée, reçoit le sien', async () => {
      s.horloge.regler(instantParis(JOURS.mardi, 10, 0));
      assert.deepEqual((await voir(J.Ida)).json.donnees, { note: true });
      await entrer(J.Jo, C.Ida, L.Ida, instantParis(JOURS.mardi, 11, 0));
      await entrer(J.Max, C.Lea, L.Lea, instantParis(JOURS.mardi, 11, 5));
      assert.ok(!journal.some((l) => l.includes('envoi interrompu')), journal.join('\n'));
      const r = await arrivees('Ida', 'Lea');
      assert.deepEqual([r.envoyes.apple, r.ranges.apple], [['Lea'], ['Lea']]);
    });

    test('par le web : Ada a vu la carte sans l’accepter, Bob entre, rien vers ses navigateurs ; Cleo reçoit le sien ; les abonnements d’Ada restent', async () => {
      s.horloge.regler(instantParis(JOURS.mardi, 10, 0));
      assert.deepEqual((await voir(J.Ada)).json.donnees, { note: true });
      await entrer(J.Bob, C.Ada, L.Ada, instantParis(JOURS.mardi, 11, 10));
      await entrer(J.Dan, C.Cleo, L.Cleo, instantParis(JOURS.mardi, 11, 15));
      assert.ok(!journal.some((l) => l.includes('envoi interrompu')), journal.join('\n'));
      const r = await arrivees('Ada', 'Cleo');
      assert.deepEqual([r.envoyes.web, r.ranges.web], [['Cleo'], ['Cleo']]);
      assert.equal((await base.admin.query('SELECT 1 FROM abonnement WHERE joueur_id = $1', [J.Ada.id])).rowCount, 1);
      assert.equal((await base.admin.query('SELECT 1 FROM abonnement_web WHERE joueur_id = $1', [J.Ada.id])).rowCount, 1);
    });

    test('Eva accepte la carte : l’annonce de l’arrivée de Finn l’attend dans l’état, avec son score ; le message n’est pas renvoyé', async () => {
      s.horloge.regler(instantParis(JOURS.mardi, 10, 0));
      assert.deepEqual((await voir(J.Eva)).json.donnees, { note: true });
      await entrer(J.Finn, C.Eva, L.Eva, instantParis(JOURS.mardi, 11, 20));
      s.horloge.regler(instantParis(JOURS.mercredi, 10, 0));
      await accepter(J.Eva);
      assert.equal(await marques(J.Eva), 0);
      const etat = (await s.demande('GET', '/api/etat', { jeton: await jeton(J.Eva) })).json.donnees;
      assert.equal(etat.accordAJour, true);
      assert.equal(etat.annonces.length, 1, JSON.stringify(etat.annonces));
      const a = etat.annonces[0];
      assert.deepEqual(a.cercle, { id: C.Eva.id, nom: 'Moulin K4' });
      assert.deepEqual([a.visage.pseudo, a.aDeviner], ['Finn-K4', true]);
      assert.equal(a.texte, 'Finn-K4 a trouvé 2\u00a0de tes 3\u00a0réponses. À ton tour de deviner Finn-K4.');
      // Aucun message, ni à l'entrée ni après l'accord : ni envoyé, ni rangé.
      const r = await arrivees('Eva');
      assert.deepEqual([r.envoyes, r.ranges], [{ apple: [], web: [] }, { apple: [], web: [] }]);
    });

    test('Noe accepte la carte sur un appareil pendant que Kim entre : l’accord pas encore validé, rien ne part ; validé, rien n’est renvoyé', async () => {
      assert.deepEqual((await voir(J.Noe)).json.donnees, { note: true });
      await commeJoueur(base, J.Noe.id, async (c) => {
        await c.query('INSERT INTO consentement (id, joueur_id, version, donne_le, quinze_ans_et_plus) VALUES ($1, $2, 2, $3, true)',
          [randomUUID(), J.Noe.id, instantParis(JOURS.mercredi, 10, 30)]);
        // L'accord est écrit, pas encore validé : le message d'arrivée voit la marque et l'accord périmé.
        await entrer(J.Kim, C.Noe, L.Noe, instantParis(JOURS.mercredi, 11, 0));
      });
      assert.equal(await marques(J.Noe), 0, 'la marque est partie avec l’accord');
      assert.ok(!journal.some((l) => l.includes('envoi interrompu')), journal.join('\n'));
      const r = await arrivees('Noe');
      assert.deepEqual([r.envoyes, r.ranges], [{ apple: [], web: [] }, { apple: [], web: [] }]);
    });
  });
}

// Les Réglages disent si la nouvelle carte attend (lot 7, cinquième tour ; décidé par délégation, option recommandée) :
// `carteRefusee`, dans `GET /api/reglages`, suit la règle même du filtre des messages (`cloison_carte_refusee`, lue sous
// le module de l'envoi, comme à 18h et à l'arrivée), dans les quatre cas : la marque, oui ou non ; l'accord à jour, oui
// ou non. Le cas « marque et accord à jour » ne naît pas par les routes (l'accord efface la marque, et la route n'en pose
// pas sur un accord à jour) : il est posé à la main, pour essayer la règle. La marque, renvoyée à chaque carte montrée,
// y compris plusieurs fois à la fois, reste une seule ligne.
const NOMS_K5 = ['Wes', 'Xena', 'Yann', 'Zoe'] as const;
type NomK5 = (typeof NOMS_K5)[number];

for (const mode of ['roles', 'repli'] as ModeRoles[]) {
  describe(`Les Réglages disent si la nouvelle carte attend : \`carteRefusee\` suit le filtre des messages, mode « ${mode} »`, () => {
    let base: BaseDeTest;
    let s: ServeurDeTest;
    const J = {} as Record<NomK5, Joueur>;
    const jeton = (j: Joueur) => enTransaction(base.module('comptes'), {}, (c) =>
      ouvrirSession(c, s.config.secretSession as Buffer, j.id, new Date('2027-03-01T00:00:00Z')));
    const voir = async (j: Joueur) => s.demande('POST', '/api/vu', { jeton: await jeton(j), corps: { objet: 'carte', cercle: null } });
    const marques = async (j: Joueur) =>
      (await base.admin.query("SELECT 1 FROM vu WHERE joueur_id = $1 AND objet = 'carte'", [j.id])).rowCount;
    const accepter = async (j: Joueur) => {
      const carte = (await s.demande('GET', '/api/accord', { jeton: await jeton(j) })).json.donnees as { version: string; empreinte: string };
      const r = await s.demande('POST', '/api/accord', {
        jeton: await jeton(j), corps: { version: carte.version, empreinte: carte.empreinte, quinzeAnsEtPlus: true, jeton: null } });
      assert.deepEqual(r.json.donnees, { jeton: null }, r.texte);
    };

    before(async () => {
      base = await baseDeTest(mode);
      await contenuPublic(base);
      s = await serveurDeTest(base, instantParis(JOURS.lundi, 10, 0), CLES);
      for (const nom of NOMS_K5) J[nom] = await nouveauJoueur(base, `${nom}-K5`, nom[0] as string);
      // La nouvelle carte : l'accord de chacun n'est plus à jour.
      assert.equal(await enregistrerLaCarte(base.module('proprietaire'), composerLaCarte(RESPONSABLE)), 2);
    });
    after(async () => {
      await s?.fin();
      await base?.fin();
    });

    test('la marque renvoyée à chaque carte montrée, même plusieurs fois à la fois : une seule ligne, `{ note: true }` à chaque fois', async () => {
      const r = await Promise.all([voir(J.Wes), voir(J.Wes), voir(J.Wes)]);
      assert.deepEqual(r.map((x) => x.json.donnees), [{ note: true }, { note: true }, { note: true }], r.map((x) => x.texte).join('\n'));
      assert.deepEqual((await voir(J.Wes)).json.donnees, { note: true });
      assert.equal(await marques(J.Wes), 1);
    });

    test('la carte notée avec un cercle : `introuvable`, rien n’est écrit ; sans session, `non_connecte` d’abord ; avec `cercle: null`, la marque', async () => {
      // Vic, à lui seul : un compte à l'accord périmé, sans marque, dans son propre cercle (revue de code du lot 7,
      // cinquième tour, constat 5 : CONTRAT.md, 2.3, l'ordre des réponses).
      const vic = await nouveauJoueur(base, 'Vic-K5', 'V');
      const cercle = await creerCercle(base, vic, 'Cercle K5');
      const avec = (corps: unknown, j: Joueur | null) => (async () =>
        s.demande('POST', '/api/vu', { ...(j === null ? {} : { jeton: await jeton(j) }), corps }))();
      assert.equal((await avec({ objet: 'carte', cercle: cercle.id }, vic)).json.erreur, 'introuvable');
      assert.equal(await marques(vic), 0, 'rien n’est écrit');
      assert.equal((await avec({ objet: 'carte', cercle: cercle.id }, null)).json.erreur, 'non_connecte');
      assert.equal((await avec({ objet: 'carte', cercle: null }, null)).json.erreur, 'non_connecte');
      assert.equal(await marques(vic), 0);
      assert.deepEqual((await avec({ objet: 'carte', cercle: null }, vic)).json.donnees, { note: true }, 'Vic pouvait être noté');
      assert.equal(await marques(vic), 1);
    });

    test('quatre cas, marque oui ou non, accord à jour oui ou non : `carteRefusee` est vrai pour le seul « marque, accord périmé », comme le filtre', async () => {
      // Wes : marque, accord périmé (le test d'avant). Xena : accord à jour, puis une marque posée à la main.
      // Yann : ni marque ni accord à jour. Zoe : accord à jour, sans marque.
      if ((await marques(J.Wes)) === 0) assert.deepEqual((await voir(J.Wes)).json.donnees, { note: true });
      await accepter(J.Xena);
      await base.admin.query("INSERT INTO vu (joueur_id, objet) VALUES ($1, 'carte')", [J.Xena.id]);
      await accepter(J.Zoe);
      const instant = s.horloge.maintenant();
      const lignes: Record<string, unknown>[] = [];
      for (const nom of NOMS_K5) {
        const j = J[nom];
        const marque = (await marques(j)) === 1;
        const aJour = (await s.demande('GET', '/api/etat', { jeton: await jeton(j) })).json.donnees.accordAJour as boolean;
        const r = await s.demande('GET', '/api/reglages', { jeton: await jeton(j) });
        const filtre = (await enTransaction(base.module('envoi'), { instant }, (c) => c.query<{ oui: boolean }>(
          'SELECT cloison_carte_refusee($1, $2) AS oui', [j.id, instant]))).rows[0]?.oui;
        lignes.push({ nom, marque, aJour, reglages: r.json.donnees?.carteRefusee, filtre });
      }
      assert.deepEqual(lignes, [
        { nom: 'Wes', marque: true, aJour: false, reglages: true, filtre: true },
        { nom: 'Xena', marque: true, aJour: true, reglages: false, filtre: false },
        { nom: 'Yann', marque: false, aJour: false, reglages: false, filtre: false },
        { nom: 'Zoe', marque: false, aJour: true, reglages: false, filtre: false },
      ]);
    });
  });
}

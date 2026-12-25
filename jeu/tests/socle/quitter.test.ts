// « Quitter un cercle » (lot 7 du jeu entier ; règle 4 ; CONTRAT.md, 2.6 ; src/serveur/routes/quitter.ts), sur une base
// d'essai et par le vrai serveur HTTP, dans les deux modes de la base :
// - les refus : un corps mal formé, sans session, un cercle qui n'est pas le sien (comme un cercle qui n'existe pas), un
//   joueur provisoire ; rien ne bouge ;
// - un départ avant 18h, dans ce cercle seulement (P-37) : sa place, sa carte du jour, son Pas de Côté et ses
//   tempéraments de ce cercle partent ; ses autres titres restent sous « un ancien membre » ; la carte où son visage
//   était posé redevient vide ; le lien qui l'avait fait entrer ne le désigne plus ; il garde son compte, ses réponses,
//   ses autres cercles ; aucun message au cercle ;
// - un départ après 18h (D-067) : le verdict reste, un « jumeau » devient « juste », les points restent ;
// - le dernier membre parti, le cercle part avec son histoire (le ménage, src/base/effacement.ts) ;
// - sans plus aucun cercle : 5.1 avec `premierCercle` faux, la marque dans « Emporter mes données », un nouveau cercle
//   possible ; s'il revient dans un cercle, il y entre comme un nouveau membre ; « Tout effacer » emporte la marque ;
// - la marque : posée au seul départ qui le laisse sans cercle (pas quand il garde un autre cercle), effacée dès qu'il
//   est de nouveau dans un cercle, qu'il le crée ou y entre (une entrée refusée ne l'efface pas), reposée au départ
//   suivant qui le laisse sans cercle (relecture de D-115, correction 1) ;
// - l'accroche des départs de Deviner, pour le seul cercle quitté ; un geste en cours fait attendre le départ ; deux
//   « Quitter » envoyés ensemble ne retirent la carte qu'une fois ; une manche qui s'ouvre pendant un départ l'attend,
//   et se tire sans le partant (revue de code du lot 7, constat 5) ;
// - ses titres d'un cercle quitté (option A de Game design, lecture à trancher par le porteur : un seul test, isolé) ;
//   L'Original et Le Pont de ce cercle quittent Moi dès le départ ; Le Mesuré reste ;
// - au départ de son dernier cercle, ses tempéraments de la personne partent (constat 3 de la revue du lot 1) ; s'il
//   en restait un sans cercle, lui seul le verrait, et il ne pourrait pas l'écrire ;
// - le journal des départs (migration `…-departs.sql`) : chaque départ y écrit la place quittée, le joueur, le cercle
//   et le jour ; seul le propriétaire le lit ; après une vraie sauvegarde et une vraie restauration (pg_dump,
//   pg_restore), son rejeu refait les départs, après celui des effacements, et ne retire que la place notée : parti puis
//   revenu par un lien, un autre jour ou le même, la nouvelle place reste ; entré puis parti, la copie prise entre les
//   deux, la place est retirée (revue du second tour, constat 1) ; un cercle effacé depuis la copie, vide après les deux
//   rejeux, repart, l'interrupteur des cercles vides éteint, et un cercle vide encore en service reste (revue du
//   troisième tour, constat 1) ;
// - la restauration (src/serveur/restauration.ts ; LISEZMOI de src/base, « Restaurer une sauvegarde ») : les deux
//   journaux et les trois listes de cercles sont étiquetés (sorte, date de lecture, nombre, empreinte), et refusés
//   coupés, retouchés, échangés ou mal recopiés ; une lecture du pas 1 qui suit les listes de la copie, ou les précède
//   de plus de deux heures, est refusée, à la milliseconde ; le rejeu des effacements laisse un cercle encore en
//   service (la scène « Solo »), et la vérification dit un cercle en service effacé ; une copie d'avant la migration
//   des départs, ses migrations jouées serveurs arrêtés, avant les rejeux ; restaurer sans la liste « en service » ;
//   l'effacement des cercles disparus a ses gardes, une par test : sous le seul module du ménage, seulement sur la
//   liste confirmée par le passage à blanc, seulement sur des cercles qui avaient un membre dans la copie, et chacune
//   des quatre demandes expresses (`enServiceVide`, `aucunCercleCommun`, `habitesHorsService`, `videsHorsService`)
//   refusée sans son cas, comme son cas sans elle ; `videsHorsService` refusée l'interrupteur éteint ; le passage à
//   blanc rend ses dates et ses cinq nombres ; la vérification rend les cercles en cause, et n'est en ordre qu'avec la
//   demande de chacun (revues des quatrième, cinquième et sixième tours) ;
// - « Tout effacer » emporte les lignes du journal des départs ; sa migration, sur une base amenée juste avant elle ;
// - le dernier membre parti, par « Quitter » ou par « Tout effacer », pendant qu'un invité entre : le ménage attend
//   l'entrée, et l'invité reste dans son cercle (revue de code du lot 7, constat 1) ; de même pour le ménage de chaque
//   jour, qui efface un cercle resté sans membre, et rattrape le second temps de « Quitter » quand le ménage était en
//   panne (constat 2 : le départ est fait, la réponse le dit) ; un départ envoyé avec le numéro du cercle en majuscules prend le même
//   verrou que l'entrée (lot 1, rapport du verrou) ;
// - l'ordre des verrous (lot 3) : « Quitter », les deux temps de « Tout effacer » et le ménage de chaque jour prennent le
//   verrou de chacun de leurs cercles, en ordre croissant, avant toute écriture (vu dans pg_locks : ni ligne prise, ni
//   table écrite pendant l'attente) ; par la vraie route, un départ en vol pendant que la révélation du dimanche fige
//   les titres : ni erreur, ni interblocage, Le Fidèle des restants figé ;
// - le lien qui avait fait entrer le partant perd son heure (Juridique, constat 4) : servi, sans heure ni jour, pour
//   lui, pour un autre et sans session ; la liaison du défi ne le prend pas ; le ménage le garde ;
// - le message du soir ne part qu'à qui a un cercle (demande du coordinateur, lecture prudente) : sans cercle, rien,
//   ni par Apple ni par le web, ses abonnements gardés ; rentré dans un cercle, le message revient ; qui garde un
//   cercle le reçoit toujours ;
// - l'interrupteur des cercles vides éteint (revue du second tour, constat 7) : le cercle quitté par son dernier membre
//   reste, vide, et le ménage le laisse ; « Tout effacer » efface toujours le cercle qu'il laisse vide ; rallumé, le
//   ménage suivant efface celui qui était resté ;
// - les départs dans « Emporter mes données » (Juridique, art. 15) : le sien, sans le numéro ni le nom du cercle ; rien
//   de lui chez un autre, ni dans le fichier, ni dans la base au nom de l'autre ; rien après « Tout effacer » ;
// - la migration de « Quitter » sur une base amenée juste avant elle, avec des joueurs inventés
//   (outils/joueurs-inventes.ts) ; un ancien serveur qui redémarre ensuite ne casse rien. Son numéro n'est écrit ici
//   nulle part : le test la trouve par son nom.
// Textes, joueurs et réponses inventés (lot inventé, jamais le vrai lot).

import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { randomBytes, randomUUID } from 'node:crypto';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, describe, test } from 'node:test';
import type pg from 'pg';
import { inventerJoueurs } from '../../outils/joueurs-inventes.ts';
import { CARTE } from '../../src/base/carte.ts';
import { creerPool, creerPoolModule, enTransaction, type ModuleOuProprietaire } from '../../src/base/connexion.ts';
import { installerBase } from '../../src/base/installation.ts';
import { basculerLesCerclesVides, effacerCercleQuitte, restesDuJoueur, toutEffacer } from '../../src/base/effacement.ts';
import { passerLeMenage } from '../../src/base/menage.ts';
import { jouerMigrations, lireMigrations } from '../../src/base/migrations.ts';
import { appliquerDroits, creerRoles, DROITS } from '../../src/base/roles.ts';
import type { Aujourdhui, CarteADeviner, EtapeDeviner } from '../../src/contrat.ts';
import type { ModeRoles } from '../../src/serveur/config.ts';
import { b64url, chiffrerReponse } from '../../src/serveur/crypto.ts';
import { horlogeReglable, instantParis } from '../../src/serveur/horloge.ts';
import type { EnvoyeurApns } from '../../src/serveur/apns.ts';
import { creerJournal } from '../../src/serveur/journal.ts';
import type { EnvoyeurWeb } from '../../src/serveur/message-web.ts';
import { typographier } from '../../src/serveur/phrases.ts';
import { creerPlanificateur } from '../../src/serveur/planificateur.ts';
import { creerDeviner } from '../../src/serveur/routes/deviner.ts';
import { empreinteDuLien } from '../../src/serveur/routes/entree.ts';
import type { AvantDepart } from '../../src/serveur/routes/reglages.ts';
import {
  effacerLesCerclesDisparus, lireLesCerclesDeLaCopie, lireLesCerclesEnService, lireLesChoix, lireLesJournaux, lireLesLiens, rejouerLesDeparts, rejouerLesEffacements,
  rejouerLesChoix, verifierLaRestauration, verifierLesRejeux, viserLesCerclesDisparus, type JournauxLus, type ListeDeCercles, type ListesDeLaRestauration,
} from '../../src/serveur/restauration.ts';
import { ouvrirSession } from '../../src/serveur/sessions.ts';
import {
  baseDeTest, CLE_IDENTITES_TEST, CLE_REPONSES_TEST, commeJoueur, contenuPublic, creerCercle, entrer, inviter, JOURS, MARDI_MIDI, nouveauJoueur,
  peupler, PROPRIETAIRE_DE_TEST, repondre, toutCeQuIlVoit, toutLeContenu, urlDeTest, type BaseDeTest, type Invitation, type Joueur, type Monde,
} from './aides.ts';
import { fauxNavigateur } from './aides-porte-web.ts';
import { serveurDeTest, type ServeurDeTest } from './aides-serveur.ts';

// L'interrupteur des cercles vides (src/base/effacement.ts) est éteint tant que le porteur n'a pas répondu (D-115,
// point A) : ces tests l'allument, sauf ceux qui jouent la position éteinte (« L'interrupteur des cercles vides éteint »).
basculerLesCerclesVides(true);

const TABLES = Object.keys(CARTE);
const A_PARIS = (jour: string, h: number, m = 0) => instantParis(jour, h, m);
const CLES = { CLE_REPONSES: b64url(CLE_REPONSES_TEST), CLE_IDENTITES: b64url(CLE_IDENTITES_TEST) };
/** Les tables qui portent un cercle (colonne `cercle_id`), d'après la carte des données ; sauf le journal des départs,
 *  qui garde exprès le numéro d'un cercle effacé, pour refaire le départ après une restauration (`…-departs.sql`). */
const TABLES_DU_CERCLE = Object.entries(CARTE).filter(([n, t]) => 'cercle_id' in t.colonnes && n !== 'depart').map(([n]) => n);

for (const mode of ['roles', 'repli'] as ModeRoles[]) {
  describe(`Quitter un cercle (lot 7), mode « ${mode} »`, () => {
    let base: BaseDeTest;
    let m: Monde;
    let s: ServeurDeTest;
    const jetons = new Map<string, string>();
    const sessionDe = async (joueur: string) => {
      const deja = jetons.get(joueur);
      if (deja) return deja;
      const j = await enTransaction(base.module('comptes'), {}, (c) =>
        ouvrirSession(c, s.config.secretSession as Buffer, joueur, new Date('2027-04-01T00:00:00Z')));
      jetons.set(joueur, j);
      return j;
    };
    const quitter = async (joueur: string, cercle: string) =>
      s.demande('POST', '/api/cercle/quitter', { jeton: await sessionDe(joueur), corps: { cercle, confirmation: 'quitter' } });
    const lire = async (joueur: string, chemin: string) => s.demande('GET', chemin, { jeton: await sessionDe(joueur) });
    /** Moi lu le dimanche 25 octobre à 18h, le soir dont datent les tempéraments du monde inventé (`peupler`) : Moi les
     *  lit par `temperamentsDeLaPersonne`, avec la garde sur `depuis` (intégration 2, raccord 2) ; avant ce 18h, il n'en
     *  dit aucun. Puis l'horloge revient (intégration 3). */
    const moiLeDimanche = async (joueur: string) => {
      const avant = s.horloge.maintenant();
      s.horloge.regler(A_PARIS(JOURS.dimanche, 18));
      try { return await lire(joueur, '/api/moi'); } finally { s.horloge.regler(avant); }
    };
    const ligne = async (sql: string, v: unknown[]) => (await base.admin.query(sql, v)).rows[0];
    const compter = async (sql: string, v: unknown[]) => (await base.admin.query(sql, v)).rowCount;
    /** Ce qui porte encore ce cercle, table par table (vide : rien). */
    const restesDuCercle = async (cercle: string) => {
      const restes: string[] = [];
      for (const t of TABLES_DU_CERCLE) if ((await compter(`SELECT 1 FROM "${t}" WHERE cercle_id = $1`, [cercle])) !== 0) restes.push(t);
      if ((await compter('SELECT 1 FROM cercle WHERE id = $1', [cercle])) !== 0) restes.push('cercle');
      return restes;
    };

    before(async () => {
      base = await baseDeTest(mode);
      m = await peupler(base);
      s = await serveurDeTest(base, new Date(MARDI_MIDI), CLES);
    });
    after(async () => {
      await s?.fin();
      await base?.fin();
    });

    test('les refus : un corps mal formé, sans session, un cercle qui n’est pas le sien, un joueur provisoire ; rien ne bouge', async () => {
      // Un joueur provisoire (son accord, sa session) : il n'est dans aucun cercle (la base le refuse, EL006).
      const provisoire = randomUUID();
      await commeJoueur(base, provisoire, async (c) => {
        await c.query("INSERT INTO joueur (id, etat, cree_le) VALUES ($1, 'provisoire', now())", [provisoire]);
        await c.query("INSERT INTO consentement (id, joueur_id, version, donne_le, quinze_ans_et_plus) VALUES ($1, $2, 1, '2026-10-01T08:00:00Z', true)",
          [randomUUID(), provisoire]);
      });
      const jetonProvisoire = await sessionDe(provisoire);
      const marie = await sessionDe(m.marie.id);
      const avant = await toutLeContenu(base, TABLES.filter((t) => t !== 'session'));
      for (const corps of [{ cercle: m.a.id }, { cercle: m.a.id, confirmation: 'oui' }, { cercle: m.a.id, confirmation: 'quitter', raison: 'x' },
        { cercle: 12, confirmation: 'quitter' }, { cercle: 'a b', confirmation: 'quitter' }, { confirmation: 'quitter' }]) {
        const r = await s.demande('POST', '/api/cercle/quitter', { jeton: marie, corps });
        assert.deepEqual([r.statut, r.json.erreur], [400, 'requete_invalide'], JSON.stringify(corps));
      }
      assert.equal((await s.demande('POST', '/api/cercle/quitter', { corps: { cercle: m.a.id, confirmation: 'quitter' } })).json.erreur, 'non_connecte');
      // Un cercle d'un autre, un cercle qui n'existe pas, un numéro qui n'en est pas un : la même réponse.
      for (const cercle of [m.b.id, randomUUID(), 'pas-un-cercle']) {
        const r = await quitter(m.marie.id, cercle);
        assert.deepEqual([r.statut, Object.keys(r.json).sort(), r.json.erreur], [404, ['erreur', 'fabricationMinimale', 'horloge', 'ok'], 'introuvable'], cercle);
      }
      const r = await s.demande('POST', '/api/cercle/quitter', { jeton: jetonProvisoire, corps: { cercle: m.a.id, confirmation: 'quitter' } });
      assert.equal(r.json.erreur, 'introuvable');
      assert.equal(await toutLeContenu(base, TABLES.filter((t) => t !== 'session')), avant, 'rien n’a bougé');
    });

    test('Hugo quitte « Amis » le mardi à midi : la règle 4 dans ce cercle seulement ; il garde son compte, ses réponses, ses autres cercles', async () => {
      const membreB = m.b.membres.get(m.hugo.id) as string;
      const reponses = await compter('SELECT 1 FROM reponse WHERE joueur_id = $1', [m.hugo.id]);
      const envois = await compter('SELECT 1 FROM envoi', []);
      const lignes = s.journal.length;
      assert.ok(await ligne('SELECT 1 AS x FROM titre WHERE id = $1', [m.titres.pasDeCoteB]), 'son Pas de Côté, avant');
      assert.equal(await compter("SELECT 1 FROM vu WHERE joueur_id = $1 AND objet = 'cercle_quitte'", [m.hugo.id]), 0, 'pas de marque avant');
      assert.deepEqual((await moiLeDimanche(m.hugo.id)).json.donnees.temperaments,
        [{ temperament: 'original', cercle: m.b.intitule }, { temperament: 'mesure', cercle: null }], 'Moi, avant');

      const r = await quitter(m.hugo.id, m.b.id);
      assert.equal(r.statut, 200, r.texte);
      assert.deepEqual(r.json.donnees, { quitte: true });

      // Sa place part ; ses autres cercles et son compte restent, ses réponses aussi (P-37).
      assert.equal(await compter('SELECT 1 FROM membre WHERE id = $1', [membreB]), 0);
      assert.deepEqual((await base.admin.query<{ cercle_id: string }>('SELECT cercle_id FROM membre WHERE joueur_id = $1 ORDER BY arrive_le', [m.hugo.id]))
        .rows.map((l) => l.cercle_id), [m.a.id, m.c.id]);
      assert.equal(await compter('SELECT 1 FROM joueur WHERE id = $1', [m.hugo.id]), 1);
      assert.equal(await compter('SELECT 1 FROM reponse WHERE joueur_id = $1', [m.hugo.id]), reponses);
      // Ses titres passés de « Amis » restent sous « un ancien membre », sauf Le Pas de Côté (D-045, D-066) ; celui de
      // « Famille » reste à lui ; celui d'Inès ne bouge pas.
      assert.deepEqual(await ligne('SELECT membre_id FROM titre WHERE id = $1', [m.titres.devinB]), { membre_id: null });
      assert.equal(await compter('SELECT 1 FROM titre WHERE id = $1', [m.titres.pasDeCoteB]), 0);
      assert.deepEqual(await ligne('SELECT membre_id FROM titre WHERE id = $1', [m.titres.devinA]), { membre_id: m.a.membres.get(m.hugo.id) });
      assert.deepEqual(await ligne('SELECT membre_id FROM titre WHERE id = $1', [m.titres.fideleB]), { membre_id: m.b.membres.get(m.ines.id) });
      // Ses tempéraments : L'Original de « Amis » part avec sa place, et quitte Moi dès le départ, pas au calcul du
      // dimanche suivant (clé étrangère, migration des tables) ; Le Mesuré, de la personne, reste. Le Pont de Léa, qui
      // reste dans « Amis », ne bouge pas.
      assert.equal(await compter('SELECT 1 FROM temperament WHERE id = $1', [m.temperaments.originalHugoB]), 0);
      assert.equal(await compter('SELECT 1 FROM temperament WHERE id = $1', [m.temperaments.mesureHugo]), 1);
      assert.deepEqual((await moiLeDimanche(m.hugo.id)).json.donnees.temperaments, [{ temperament: 'mesure', cercle: null }], 'Moi, après');
      assert.deepEqual((await moiLeDimanche(m.lea.id)).json.donnees.temperaments, [{ temperament: 'pont', cercle: m.b.intitule }]);
      // La manche du mardi de Léa : la carte de Hugo part ; celle d'Inès, où Léa l'avait posé, redevient vide, sans
      // « pourquoi » ni verdict, « vidée par un départ » (règle 4, J10).
      assert.equal(await compter('SELECT 1 FROM carte WHERE id = $1', [m.cartesB[0]]), 0);
      assert.deepEqual(await ligne('SELECT visage_membre_id, pourquoi, verdict, videe_par_depart FROM carte WHERE id = $1', [m.cartesB[1]]),
        { visage_membre_id: null, pourquoi: null, verdict: null, videe_par_depart: true });
      // Le lien qui l'avait fait entrer reste servi, sans plus le désigner (P-25, P-29).
      assert.deepEqual(await ligne('SELECT invite_joueur_id, lie_le IS NOT NULL AS servi, score_entree FROM invitation WHERE id = $1',
        [m.invitations.invHugoB.id]), { invite_joueur_id: null, servi: true, score_entree: null });
      // Pas de marque : il garde deux cercles (relecture de D-115, correction 1 ; elle ne vient qu'au départ du dernier).
      assert.equal(await compter("SELECT 1 FROM vu WHERE joueur_id = $1 AND objet = 'cercle_quitte'", [m.hugo.id]), 0, 'pas de marque');
      // Le cercle reste, à deux : Léa et Inès ne voient plus son visage ; lui ne voit plus le cercle.
      assert.equal(await compter('SELECT 1 FROM cercle WHERE id = $1', [m.b.id]), 1);
      const vuParLea = (await s.demande('POST', '/api/cercle/voir', { jeton: await sessionDe(m.lea.id), corps: { cercle: m.b.id } })).json.donnees;
      assert.deepEqual(vuParLea.membres.map((x: { visage: { pseudo: string } }) => x.visage.pseudo), [m.lea.pseudo, m.ines.pseudo]);
      assert.ok(!JSON.stringify(vuParLea).includes(m.hugo.pseudo), 'son pseudo n’apparaît plus');
      assert.equal((await s.demande('POST', '/api/cercle/voir', { jeton: await sessionDe(m.hugo.id), corps: { cercle: m.b.id } })).json.erreur, 'introuvable');
      assert.deepEqual((await lire(m.hugo.id, '/api/cercles')).json.donnees.cercles.map((c: { id: string }) => c.id), [m.a.id, m.c.id]);
      assert.deepEqual((await lire(m.hugo.id, '/api/etat')).json.donnees.parcours, { etape: 'jeu' });
      // Rejouée : il n'y est plus.
      assert.equal((await quitter(m.hugo.id, m.b.id)).json.erreur, 'introuvable');
      // Aucun message au cercle (D-045) ; rien de lui au journal.
      assert.equal(await compter('SELECT 1 FROM envoi', []), envois);
      const journal = s.journal.slice(lignes).join('\n');
      for (const t of [m.hugo.pseudo, m.hugo.id, m.b.id, m.b.intitule]) assert.ok(!journal.includes(t), `le journal dit : ${t}`);
    });

    // LECTURE À TRANCHER (règle 14 ; option A de Game design, docs/etape-6/rapports/titres-cercle-quitte-game-design.md ;
    // Juridique et le porteur n'ont pas encore répondu). Ses titres d'un cercle quitté restent au cercle, sous « un
    // ancien membre », et ne sont plus à lui : ni dans ses titres (Mes titres ne peut lire que ceux de ses places), ni
    // dans « Emporter mes données ». C'est la base qui le tient (`titre.membre_id`, ON DELETE SET NULL, migration des
    // tables) : l'option B demanderait de garder ce lien, donc une migration, et changerait ce seul test.
    test('option A, à trancher : ses titres d’« Amis » restent au cercle sous « un ancien membre », et ne sont plus à lui', async () => {
      const sesTitres = (await commeJoueur(base, m.hugo.id, (c) => c.query<{ id: string }>(
        'SELECT t.id FROM titre t JOIN membre mb ON mb.id = t.membre_id WHERE mb.joueur_id = $1 ORDER BY t.id', [m.hugo.id]))).rows.map((l) => l.id);
      assert.deepEqual(sesTitres, [m.titres.devinA], 'à lui : celui de « Famille » seulement');
      const vusParLea = (await commeJoueur(base, m.lea.id, (c) => c.query<{ id: string; membre_id: string | null }>(
        'SELECT id, membre_id FROM titre WHERE cercle_id = $1 ORDER BY id', [m.b.id]))).rows;
      assert.deepEqual(vusParLea.find((l) => l.id === m.titres.devinB), { id: m.titres.devinB, membre_id: null }, 'au cercle, sous « un ancien membre »');
      const f = await lire(m.hugo.id, '/api/reglages/donnees');
      assert.equal(f.statut, 200, f.texte);
      const fichier = JSON.parse(f.json.donnees.contenu) as Record<string, any>;
      assert.deepEqual(fichier.titres.map((t: { cercle: string }) => t.cercle), [m.a.intitule]);
      assert.ok(!f.json.donnees.contenu.includes(m.b.intitule), 'plus rien d’« Amis » dans son fichier');
    });

    test('Hugo quitte « Seul », dont il était le seul membre : le cercle part avec son histoire, son lien en attente et le défi qui le suivait', async () => {
      assert.ok((await restesDuCercle(m.c.id)).includes('invitation'));
      assert.equal(await compter('SELECT 1 FROM defi_en_cours WHERE joueur_id = $1', [m.hugo.id]), 1);
      const place = m.c.membres.get(m.hugo.id);
      const r = await quitter(m.hugo.id, m.c.id);
      assert.deepEqual(r.json.donnees, { quitte: true });
      assert.deepEqual(await restesDuCercle(m.c.id), []);
      assert.ok(!(await toutLeContenu(base, TABLES)).includes(m.c.intitule), 'le nom du cercle ne reste nulle part');
      assert.deepEqual({ ...await ligne('SELECT membre_id, joueur_id, parti_le::text AS le FROM depart WHERE cercle_id = $1', [m.c.id]) },
        { membre_id: place, joueur_id: m.hugo.id, le: JOURS.mardi }, 'seul reste son numéro, et celui de sa place, au journal des départs');
      assert.equal(await compter('SELECT 1 FROM defi_en_cours WHERE joueur_id = $1', [m.hugo.id]), 0);
      assert.equal(await compter("SELECT 1 FROM vu WHERE joueur_id = $1 AND objet = 'cercle_quitte'", [m.hugo.id]), 0, 'pas de marque : il garde « Famille »');
      assert.deepEqual((await lire(m.hugo.id, '/api/cercles')).json.donnees.cercles.map((c: { id: string }) => c.id), [m.a.id]);
    });

    test('le mercredi, Paul quitte « Famille » après la révélation du mardi : le verdict reste, un « jumeau » devient « juste », les points restent (D-067)', async () => {
      s.horloge.regler(A_PARIS(JOURS.mercredi, 10));
      // La carte de Hugo, où Marie avait posé Paul : jugée « jumeau » au geste (règle 11).
      await base.admin.query("UPDATE carte SET verdict = 'jumeau' WHERE id = $1", [m.cartesA[1]]);
      const points = await ligne("SELECT points FROM compte_semaine WHERE membre_id = $1 AND semaine = '2026-10-25'", [m.a.membres.get(m.marie.id)]);
      const r = await quitter(m.paul.id, m.a.id);
      assert.deepEqual(r.json.donnees, { quitte: true });
      assert.deepEqual(await ligne('SELECT visage_membre_id, verdict, videe_par_depart FROM carte WHERE id = $1', [m.cartesA[1]]),
        { visage_membre_id: null, verdict: 'juste', videe_par_depart: false });
      assert.equal(await compter('SELECT 1 FROM carte WHERE id = $1', [m.cartesA[0]]), 0, 'sa carte part avec lui');
      assert.deepEqual(await ligne("SELECT points FROM compte_semaine WHERE membre_id = $1 AND semaine = '2026-10-25'", [m.a.membres.get(m.marie.id)]),
        points, 'les points de Marie restent (scores figés)');
      // Paul n'était que dans « Famille » : 5.1, et ce n'est plus son premier cercle.
      assert.deepEqual((await lire(m.paul.id, '/api/etat')).json.donnees.parcours, { etape: 'nommer_cercle', premierCercle: false });
    });

    test('Hugo quitte « Famille », son dernier cercle : 5.1 sans « premier cercle » ; son compte, ses réponses, son portrait et la marque restent ; ses tempéraments de la personne partent', async () => {
      const reponses = await compter('SELECT 1 FROM reponse WHERE joueur_id = $1', [m.hugo.id]);
      // Un Tranché aussi, pour les deux tempéraments de la personne ; tant qu'il garde un cercle, Moi les montre.
      await commeJoueur(base, m.hugo.id, (c) => c.query("INSERT INTO temperament (id, sorte, joueur_id, depuis) VALUES ($1, 'tranche', $2, $3)",
        [randomUUID(), m.hugo.id, JOURS.dimanche]));
      assert.deepEqual((await moiLeDimanche(m.hugo.id)).json.donnees.temperaments,
        [{ temperament: 'mesure', cercle: null }, { temperament: 'tranche', cercle: null }], 'avant le départ du dernier cercle');
      const marie = await compter('SELECT 1 FROM temperament WHERE joueur_id = $1 OR membre_id = ANY ($2::uuid[])', [m.marie.id, [...m.a.membres.values()]]);
      assert.deepEqual((await quitter(m.hugo.id, m.a.id)).json.donnees, { quitte: true });
      // Ses tempéraments de la personne partent avec son dernier cercle : plus aucun dimanche ne les rejugerait ; ceux
      // des autres ne bougent pas.
      assert.equal(await compter('SELECT 1 FROM temperament WHERE joueur_id = $1', [m.hugo.id]), 0, 'aucune ligne de tempérament de la personne');
      assert.equal(await compter('SELECT 1 FROM temperament WHERE joueur_id = $1 OR membre_id = ANY ($2::uuid[])', [m.marie.id, [...m.a.membres.values()]]), marie);
      assert.deepEqual((await lire(m.hugo.id, '/api/etat')).json.donnees.parcours, { etape: 'nommer_cercle', premierCercle: false });
      // La marque, au départ du dernier cercle, sans jour ni cercle (la migration de « Quitter »).
      assert.deepEqual((await base.admin.query("SELECT jour, cercle_id FROM vu WHERE joueur_id = $1 AND objet = 'cercle_quitte'", [m.hugo.id])).rows,
        [{ jour: null, cercle_id: null }]);
      assert.deepEqual((await lire(m.hugo.id, '/api/reglages')).json.donnees.cercles, []);
      assert.equal(await compter('SELECT 1 FROM reponse WHERE joueur_id = $1', [m.hugo.id]), reponses);
      const moi = await moiLeDimanche(m.hugo.id);
      assert.equal(moi.statut, 200, moi.texte);
      assert.equal(moi.json.donnees.curseurs.length, 8);
      assert.deepEqual(moi.json.donnees.temperaments, [], 'plus de tempérament dans Moi');
      // « Famille » reste, avec Marie seule ; le titre de Hugo y reste sous « un ancien membre ».
      assert.deepEqual((await base.admin.query('SELECT joueur_id FROM membre WHERE cercle_id = $1', [m.a.id])).rows, [{ joueur_id: m.marie.id }]);
      assert.deepEqual(await ligne('SELECT membre_id FROM titre WHERE id = $1', [m.titres.devinA]), { membre_id: null });
      // « Emporter mes données » : la marque, sans jour ni cercle ; aucun cercle ; plus aucun titre à lui.
      const f = await lire(m.hugo.id, '/api/reglages/donnees');
      assert.equal(f.statut, 200, f.texte);
      const fichier = JSON.parse(f.json.donnees.contenu) as Record<string, any>;
      assert.deepEqual(fichier.cercles, []);
      assert.deepEqual(fichier.titres, []);
      assert.equal(fichier.deja_vu.length, 1);
      assert.deepEqual([fichier.deja_vu[0].quoi, fichier.deja_vu[0].jour, fichier.deja_vu[0].cercle],
        ['tu as quitté au moins un cercle (cette marque ne dit ni lequel ni quand)', null, null]);
      assert.equal(fichier.reponses.length, reponses);
      assert.deepEqual(fichier.temperaments, [], 'plus de tempérament dans son fichier');
    });

    test('sans cercle, un tempérament de la personne qui resterait : lui seul le voit, ni un ancien membre de ses cercles ni un inconnu ; il ne peut pas l’écrire', async () => {
      // « Quitter » n'en laisse aucun ; une ligne écrite par un autre chemin (ou restée d'avant) : la règle de lecture
      // seule de la migration de « Quitter » la lui montre, à lui seul.
      await base.admin.query("INSERT INTO temperament (id, sorte, joueur_id, depuis) VALUES ($1, 'mesure', $2, $3)",
        [m.temperaments.mesureHugo, m.hugo.id, JOURS.dimanche]);
      const ids = async (joueur: string) => (await commeJoueur(base, joueur, (c) => c.query<{ id: string }>(
        'SELECT id FROM temperament WHERE joueur_id = $1', [m.hugo.id]))).rows.map((l) => l.id);
      assert.deepEqual(await ids(m.hugo.id), [m.temperaments.mesureHugo], 'lui');
      assert.deepEqual((await moiLeDimanche(m.hugo.id)).json.donnees.temperaments, [{ temperament: 'mesure', cercle: null }], 'dans Moi');
      // D'anciens membres de ses cercles : Marie (encore dans « Famille »), Léa et Inès (« Amis »), Paul (parti aussi,
      // sans cercle lui non plus) ; et un compte qui n'a jamais partagé de cercle avec lui.
      const inconnu = await nouveauJoueur(base, 'Inconnu-L7Q2', 'I');
      for (const [qui, id] of [['Marie', m.marie.id], ['Léa', m.lea.id], ['Inès', m.ines.id], ['Paul', m.paul.id], ['un inconnu', inconnu.id]] as const) {
        assert.deepEqual(await ids(id), [], qui);
      }
      // L'écriture reste celle d'avant : sans cercle, la base refuse d'en créer un, et ne lui montre pas les siens pour
      // les changer ou les effacer.
      await assert.rejects(commeJoueur(base, m.hugo.id, (c) => c.query(
        "INSERT INTO temperament (id, sorte, joueur_id, depuis) VALUES ($1, 'tranche', $2, $3)", [randomUUID(), m.hugo.id, JOURS.dimanche])),
      (e: { code?: string }) => e.code === '42501', 'créer');
      const avant = await ligne('SELECT depuis::text AS depuis FROM temperament WHERE id = $1', [m.temperaments.mesureHugo]);
      assert.equal((await commeJoueur(base, m.hugo.id, (c) => c.query("UPDATE temperament SET depuis = '2026-10-18' WHERE id = $1",
        [m.temperaments.mesureHugo]))).rowCount, 0, 'changer');
      assert.equal((await commeJoueur(base, m.hugo.id, (c) => c.query('DELETE FROM temperament WHERE id = $1', [m.temperaments.mesureHugo]))).rowCount, 0, 'effacer');
      assert.deepEqual(await ligne('SELECT depuis::text AS depuis FROM temperament WHERE id = $1', [m.temperaments.mesureHugo]), avant);
    });

    test('sans cercle, un nouveau cercle reste possible ; la marque part dès sa création', async () => {
      const nouveau = await s.demande('POST', '/api/cercle', { jeton: await sessionDe(m.hugo.id), corps: { nom: 'Retour-Trace7Q2' } });
      assert.equal(nouveau.statut, 200, nouveau.texte);
      assert.deepEqual((await lire(m.hugo.id, '/api/etat')).json.donnees.parcours, { etape: 'jeu' });
      assert.equal(await compter("SELECT 1 FROM vu WHERE joueur_id = $1 AND objet = 'cercle_quitte'", [m.hugo.id]), 0, 'la marque est partie');
    });

    test('Marie, la dernière de « Famille », la quitte : le cercle part avec son histoire, titres sous « un ancien membre » compris', async () => {
      assert.ok((await restesDuCercle(m.a.id)).includes('titre'));
      assert.deepEqual((await quitter(m.marie.id, m.a.id)).json.donnees, { quitte: true });
      assert.deepEqual(await restesDuCercle(m.a.id), []);
      assert.equal(await compter('SELECT 1 FROM titre WHERE id = $1', [m.titres.devinA]), 0);
      assert.equal(await compter('SELECT 1 FROM manche WHERE id = $1', [m.mancheA]), 0);
      assert.equal(await compter("SELECT 1 FROM vu WHERE joueur_id = $1 AND objet = 'arrivee'", [m.marie.id]), 0);
      assert.deepEqual((await lire(m.marie.id, '/api/etat')).json.donnees.parcours, { etape: 'nommer_cercle', premierCercle: false });
      assert.equal(await compter("SELECT 1 FROM vu WHERE joueur_id = $1 AND objet = 'cercle_quitte'", [m.marie.id]), 1, 'sa marque');
      // Un compte sans cercle qui n'en a jamais quitté : son premier cercle (Inès n'est pas concernée ; un nouveau compte).
      const neuf = await nouveauJoueur(base, 'Neuf-L7Q2', 'N');
      assert.deepEqual((await lire(neuf.id, '/api/etat')).json.donnees.parcours, { etape: 'nommer_cercle', premierCercle: true });
    });

    test('s’il revient dans « Amis », il y entre comme un nouveau membre : ses anciens titres restent sous « un ancien membre »', async () => {
      const ancien = m.b.membres.get(m.hugo.id);
      const lien = await inviter(base, m.b, m.lea);
      const nouveau = await entrer(base, m.b, lien, m.hugo);
      assert.notEqual(nouveau, ancien);
      assert.deepEqual(await ligne('SELECT membre_id FROM titre WHERE id = $1', [m.titres.devinB]), { membre_id: null });
      assert.equal(await compter('SELECT 1 FROM titre WHERE id = $1', [m.titres.pasDeCoteB]), 0);
      assert.equal(await compter("SELECT 1 FROM vu WHERE joueur_id = $1 AND objet = 'cercle_quitte'", [m.hugo.id]), 0, 'pas de marque');
    });

    test('Marie, sans cercle, entre dans « Amis » par le lien de Léa : sa marque part ; une entrée refusée ne l’efface pas', async () => {
      // Une entrée refusée (sans lien, et sous le rond de Léa) : la marque reste.
      await assert.rejects(commeJoueur(base, m.marie.id, (c) => c.query(
        "INSERT INTO membre (id, cercle_id, joueur_id, rond, createur, arrive_le) VALUES ($1, $2, $3, 'L', false, now())",
        [randomUUID(), m.b.id, m.marie.id])), (e: { code?: string }) => e.code === 'EL004' || e.code === '42501', 'refusée');
      assert.equal(await compter("SELECT 1 FROM vu WHERE joueur_id = $1 AND objet = 'cercle_quitte'", [m.marie.id]), 1, 'la marque reste');
      await entrer(base, m.b, await inviter(base, m.b, m.lea), m.marie);
      assert.equal(await compter("SELECT 1 FROM vu WHERE joueur_id = $1 AND objet = 'cercle_quitte'", [m.marie.id]), 0, 'la marque part');
      assert.deepEqual((await lire(m.marie.id, '/api/etat')).json.donnees.parcours, { etape: 'jeu' });
    });

    test('Marie quitte « Amis », de nouveau son dernier cercle : la marque revient, et 5.1 n’est pas son premier cercle', async () => {
      assert.deepEqual((await quitter(m.marie.id, m.b.id)).json.donnees, { quitte: true });
      assert.deepEqual((await base.admin.query("SELECT jour, cercle_id FROM vu WHERE joueur_id = $1 AND objet = 'cercle_quitte'", [m.marie.id])).rows,
        [{ jour: null, cercle_id: null }]);
      assert.deepEqual((await lire(m.marie.id, '/api/etat')).json.donnees.parcours, { etape: 'nommer_cercle', premierCercle: false });
    });

    test('« Tout effacer » après « Quitter » : la marque part avec le compte', async () => {
      assert.equal(await compter("SELECT 1 FROM vu WHERE joueur_id = $1 AND objet = 'cercle_quitte'", [m.marie.id]), 1);
      const r = await s.demande('POST', '/api/tout-effacer', { jeton: await sessionDe(m.marie.id), corps: { confirmation: 'tout-effacer', apple: null } });
      assert.deepEqual(r.json.donnees, { efface: true, voie: 'apple', revoque: false });
      assert.equal(await compter('SELECT 1 FROM vu WHERE joueur_id = $1', [m.marie.id]), 0);
      assert.deepEqual(await restesDuJoueur(base.module('menage'), m.marie.id), []);
    });

    test('la marque se garde sans jour ni cercle : la base refuse les autres formes ; le téléphone ne peut pas la poser', async () => {
      const j = m.ines;
      const r = await s.demande('POST', '/api/vu', { jeton: await sessionDe(j.id), corps: { objet: 'cercle_quitte', cercle: null } });
      assert.deepEqual([r.statut, r.json.erreur], [400, 'requete_invalide'], 'ce n’est pas un ObjetVu');
      assert.equal(await compter("SELECT 1 FROM vu WHERE joueur_id = $1 AND objet = 'cercle_quitte'", [j.id]), 0);
      for (const [colonne, valeur] of [['cercle_id', m.b.id], ['jour', JOURS.mardi]] as const) {
        await assert.rejects(commeJoueur(base, j.id, (c) => c.query(`INSERT INTO vu (joueur_id, objet, ${colonne}) VALUES ($1, 'cercle_quitte', $2)`,
          [j.id, valeur])), (e: { code?: string }) => e.code === '23514', colonne);
      }
    });
  });
}

// ------------------------------------------------------------------------------------------------------------------
// L'accroche des départs, par le vrai chemin, pour le seul cercle quitté : le mercredi, Marie se trompe deux fois dans
// « Famille », Léa deux fois dans « Amis » ; Hugo, des deux cercles, quitte « Famille » avant 18h. Les erreurs de Marie
// partent, celles de Léa restent (P-37). Puis il quitte « Amis » pendant qu'un geste de Léa tient sa manche, deux fois
// d'un coup : le départ attend le geste, et la carte ne sort des comptes qu'une fois.

for (const mode of ['roles', 'repli'] as ModeRoles[]) {
  describe(`Quitter et la journée en cours : l’accroche des départs de Deviner, pour ce seul cercle, mode « ${mode} »`, () => {
    let base: BaseDeTest;
    let s: ServeurDeTest;
    const FAMILLE = randomUUID();
    const AMIS = randomUUID();
    const VOISINS = randomUUID();
    const J: Record<string, Joueur> = {};
    const membres = new Map<string, string>(); // « cercle:nom » → membre
    const nomDe = new Map<string, string>(); // membre → nom
    const jetons = new Map<string, string>();
    const MERCREDI = JOURS.mercredi;
    const jeton = async (nom: string) => {
      const deja = jetons.get(nom);
      if (deja) return deja;
      const j = await enTransaction(base.module('comptes'), {}, (c) =>
        ouvrirSession(c, s.config.secretSession as Buffer, (J[nom] as Joueur).id, new Date('2027-03-01T00:00:00Z')));
      jetons.set(nom, j);
      return j;
    };
    const geste = async (nom: string, chemin: string, corps: unknown) => {
      const r = await s.demande('POST', chemin, { jeton: await jeton(nom), corps });
      assert.equal(r.statut, 200, `${chemin} : ${r.texte}`);
      return r.json.donnees;
    };
    const comptes = async (cercle: string, nom: string) => (await base.admin.query<{ points: number; erreurs_faites: number; passes_faites: number }>(
      "SELECT points, erreurs_faites, passes_faites FROM compte_semaine WHERE membre_id = $1 AND semaine = '2026-10-25'",
      [membres.get(`${cercle}:${nom}`)])).rows[0] ?? { points: 0, erreurs_faites: 0, passes_faites: 0 };
    /** Ouvre la manche du mercredi de `nom` dans `cercle`, et y pose deux erreurs : chaque visage sur la carte de l'autre. */
    const deuxErreurs = async (nom: string, cercle: string): Promise<Map<string, CarteADeviner>> => {
      const a = (await geste(nom, '/api/deviner/ouvrir', { cercle })) as Aujourdhui;
      const e = a.etape as Extract<EtapeDeviner, { ouverte: true }>;
      assert.equal(e.type, 'deviner');
      assert.equal(e.cartes.length, 2);
      const auteurs = new Map((await base.admin.query<{ id: string; auteur: string }>('SELECT id, auteur_membre_id AS auteur FROM carte WHERE id = ANY ($1::uuid[])',
        [e.cartes.map((k) => k.id)])).rows.map((l) => [nomDe.get(l.auteur) as string, e.cartes.find((k) => k.id === l.id) as CarteADeviner]));
      const [x, y] = [...auteurs.keys()] as [string, string];
      await geste(nom, '/api/deviner/poser', { carte: (auteurs.get(x) as CarteADeviner).id, visage: membres.get(`${cercle}:${y}`) });
      await geste(nom, '/api/deviner/poser', { carte: (auteurs.get(y) as CarteADeviner).id, visage: membres.get(`${cercle}:${x}`) });
      return auteurs;
    };
    let cartesMarie = new Map<string, CarteADeviner>();
    let cartesLea = new Map<string, CarteADeviner>();

    before(async () => {
      base = await baseDeTest(mode);
      await contenuPublic(base);
      for (const [nom, rond] of [['Marie', 'M'], ['Paul', 'P'], ['Hugo', 'H'], ['Lea', 'L'], ['Zoe', 'Z'], ['Noa', 'N'], ['Ivo', 'I'],
        ['Eli', 'E'], ['Ada', 'A']] as const) {
        J[nom] = await nouveauJoueur(base, `${nom}-L7Q2`, rond);
      }
      for (const [cercle, intitule, noms] of [[FAMILLE, 'Famille-L7Q2', ['Marie', 'Paul', 'Hugo']], [AMIS, 'Amis-L7Q2', ['Lea', 'Hugo', 'Zoe']],
        [VOISINS, 'Voisins-L7Q2', ['Noa', 'Ivo', 'Eli', 'Ada']]] as const) {
        await base.admin.query("INSERT INTO cercle (id, intitule, entree_1, entree_2, entree_3) VALUES ($1, $2, 'T01', 'T02', 'T03')", [cercle, intitule]);
        for (const [i, nom] of noms.entries()) {
          const r = await base.admin.query<{ id: string }>(`INSERT INTO membre (id, cercle_id, joueur_id, rond, createur, arrive_le)
            VALUES (gen_random_uuid(), $1, $2, $3, $4, $5) RETURNING id`, [cercle, (J[nom] as Joueur).id, (J[nom] as Joueur).rond, i === 0,
            new Date(Date.UTC(2026, 9, 5, 8, 0, i))]);
          membres.set(`${cercle}:${nom}`, (r.rows[0] as { id: string }).id);
          nomDe.set((r.rows[0] as { id: string }).id, nom);
        }
      }
      // Les réponses au texte du mardi (T05), que Marie et Léa devinent le mercredi ; celle de Hugo vaut pour ses deux cercles.
      for (const [nom, r] of [['Marie', { position: 3, raison: 2 }], ['Paul', { position: 4, raison: 1 }], ['Hugo', { position: 2, raison: 3 }],
        ['Lea', { position: 5, raison: 1 }], ['Zoe', { position: 1, raison: 4 }], ['Noa', { position: 2, raison: 1 }],
        ['Ivo', { position: 4, raison: 2 }], ['Eli', { position: 5, raison: 3 }], ['Ada', { position: 1, raison: 2 }]] as const) {
        const j = J[nom] as Joueur;
        await base.admin.query("INSERT INTO reponse (joueur_id, texte_id, moment, chiffre, consentement_id) VALUES ($1, 'T05', 'jour', $2, $3)",
          [j.id, chiffrerReponse(CLE_REPONSES_TEST, j.id, 'T05', r), j.consentement]);
      }
      s = await serveurDeTest(base, A_PARIS(MERCREDI, 10), CLES);
    });
    after(async () => {
      await s?.fin();
      await base?.fin();
    });

    test('avant 18h, Hugo quitte « Famille » : les deux erreurs de Marie partent ; celles de Léa, dans « Amis », restent', async () => {
      cartesMarie = await deuxErreurs('Marie', FAMILLE);
      cartesLea = await deuxErreurs('Lea', AMIS);
      const [marie, lea] = [await comptes(FAMILLE, 'Marie'), await comptes(AMIS, 'Lea')];
      assert.deepEqual([marie.erreurs_faites, lea.erreurs_faites], [2, 2]);
      const cartesAmis = (await base.admin.query('SELECT id, visage_membre_id, verdict, videe_par_depart FROM carte WHERE cercle_id = $1 ORDER BY id', [AMIS])).rows;
      s.horloge.regler(A_PARIS(MERCREDI, 11));
      const r = await s.demande('POST', '/api/cercle/quitter', { jeton: await jeton('Hugo'), corps: { cercle: FAMILLE, confirmation: 'quitter' } });
      assert.deepEqual(r.json.donnees, { quitte: true });
      const apres = await comptes(FAMILLE, 'Marie');
      assert.deepEqual([apres.points - marie.points, apres.erreurs_faites - marie.erreurs_faites, apres.passes_faites - marie.passes_faites], [0, -2, 0],
        'les deux erreurs partent ; la carte vidée n’est pas une passe');
      assert.deepEqual(await ligneDe(base, 'SELECT visage_membre_id, videe_par_depart FROM carte WHERE id = $1', [(cartesMarie.get('Paul') as CarteADeviner).id]),
        { visage_membre_id: null, videe_par_depart: true });
      assert.equal((await base.admin.query('SELECT 1 FROM carte WHERE id = $1', [(cartesMarie.get('Hugo') as CarteADeviner).id])).rowCount, 0);
      // « Amis » ne bouge pas : ni les comptes de Léa, ni ses cartes, ni la carte de Hugo, ni son visage posé.
      assert.deepEqual(await comptes(AMIS, 'Lea'), lea);
      assert.deepEqual((await base.admin.query('SELECT id, visage_membre_id, verdict, videe_par_depart FROM carte WHERE cercle_id = $1 ORDER BY id', [AMIS])).rows,
        cartesAmis);
      // Sa réponse au texte du mardi reste : elle vaut encore dans « Amis ».
      assert.equal((await base.admin.query("SELECT 1 FROM reponse WHERE joueur_id = $1 AND texte_id = 'T05'", [(J.Hugo as Joueur).id])).rowCount, 1);
    });

    test('un geste de Léa tient sa manche : le départ de Hugo l’attend ; deux « Quitter » envoyés ensemble ne retirent ses cartes qu’une fois', async () => {
      // Des erreurs plus tôt dans la semaine : une double soustraction se verrait (les comptes ne descendent pas sous 0).
      await base.admin.query("UPDATE compte_semaine SET erreurs_faites = erreurs_faites + 5 WHERE membre_id = $1 AND semaine = '2026-10-25'",
        [membres.get(`${AMIS}:Lea`)]);
      const avant = await comptes(AMIS, 'Lea');
      assert.equal(avant.erreurs_faites, 7);
      const manche = (await base.admin.query<{ id: string }>('SELECT manche_id AS id FROM carte WHERE id = $1', [(cartesLea.get('Zoe') as CarteADeviner).id])).rows[0]?.id;
      // Le geste en cours : la manche prise comme la prend Deviner (routes/deviner.ts), dans une transaction ouverte.
      const geste = await base.admin.connect();
      let fini = 0;
      try {
        await geste.query('BEGIN');
        await geste.query('SELECT id FROM manche WHERE id = $1 FOR UPDATE', [manche]);
        const corps = { cercle: AMIS, confirmation: 'quitter' };
        const demandes = [0, 1].map(async () => {
          const r = await s.demande('POST', '/api/cercle/quitter', { jeton: await jeton('Hugo'), corps });
          fini += 1;
          return r;
        });
        await new Promise((r) => setTimeout(r, 400));
        assert.equal(fini, 0, 'le départ attend la fin du geste');
        await geste.query('COMMIT');
        const reponses = await Promise.all(demandes);
        assert.deepEqual(reponses.map((r) => r.json.donnees?.quitte ?? r.json.erreur).sort(), [true, 'introuvable'].sort(),
          'un seul départ ; l’autre trouve qu’il n’y est plus');
      } finally {
        await geste.query('ROLLBACK').catch(() => undefined);
        geste.release();
      }
      const apres = await comptes(AMIS, 'Lea');
      assert.equal(apres.erreurs_faites, 5, 'ses deux cartes sortent des comptes une fois, pas deux');
      assert.deepEqual(await ligneDe(base, 'SELECT visage_membre_id, videe_par_depart FROM carte WHERE id = $1', [(cartesLea.get('Zoe') as CarteADeviner).id]),
        { visage_membre_id: null, videe_par_depart: true });
      assert.deepEqual((await s.demande('GET', '/api/etat', { jeton: await jeton('Hugo') })).json.donnees.parcours, { etape: 'nommer_cercle', premierCercle: false });
    });

    test('Noa ouvre sa manche pendant que Ivo quitte « Voisins » (quatre membres) : l’ouverture attend le départ, et la manche se tire sans lui', async () => {
      // Le départ de Ivo, tenu ouvert après ses premiers gestes, comme les fait « Quitter » : le verrou du cercle, sa place.
      const depart = await base.module('jeu').connect();
      try {
        await depart.query('BEGIN');
        await depart.query("SELECT set_config('elenchos.joueur', $1, true)", [(J.Ivo as Joueur).id]);
        await depart.query("SELECT pg_advisory_xact_lock(hashtextextended('cercle:' || $1::uuid::text, 0))", [VOISINS]);
        await depart.query('DELETE FROM membre WHERE joueur_id = $1 AND cercle_id = $2', [(J.Ivo as Joueur).id, VOISINS]);
        let fini = false;
        const ouverture = s.demande('POST', '/api/deviner/ouvrir', { jeton: await jeton('Noa'), corps: { cercle: VOISINS } })
          .finally(() => { fini = true; });
        await new Promise((r) => setTimeout(r, 400));
        assert.equal(fini, false, 'l’ouverture attend le départ');
        await depart.query('COMMIT');
        const r = await ouverture;
        assert.equal(r.statut, 200, r.texte);
        const auteurs = (await base.admin.query<{ auteur: string }>(
          'SELECT k.auteur_membre_id AS auteur FROM carte k JOIN manche m ON m.id = k.manche_id WHERE m.cercle_id = $1', [VOISINS])).rows.map((l) => l.auteur);
        assert.ok(auteurs.length > 0, 'la manche a des cartes');
        assert.ok(!auteurs.includes(membres.get(`${VOISINS}:Ivo`) as string), 'aucune carte de Ivo');
      } finally {
        await depart.query('ROLLBACK').catch(() => undefined);
        depart.release();
      }
    });
  });
}

async function ligneDe(base: BaseDeTest, sql: string, v: unknown[]): Promise<unknown> {
  return (await base.admin.query(sql, v)).rows[0];
}

// ------------------------------------------------------------------------------------------------------------------
// La migration de « Quitter » sur une base amenée juste avant elle, peuplée de joueurs inventés (outils/joueurs-inventes.ts), jamais d'une
// copie des vraies données : elle se joue sans rien changer à ce qui existe ; un départ pose la marque ; puis un ancien
// serveur (les migrations d'avant elle, les seules qu'il connaît, et les mêmes droits) redémarre : il ne rejoue rien, ne refuse rien, et la marque
// reste. Ce que ce test ne peut pas faire, l'ancien code lui-même, a été essayé à part (rapport du lot 7).

/** Une base d'essai neuve, amenée à la migration `jusqua`, comme l'aurait fait un serveur de cette version : les
 *  migrations, puis, en mode « roles », les rôles et leurs droits. La forme est celle de `baseDeTest` (aides.ts). */
async function baseAmeneeA(mode: ModeRoles, jusqua: number): Promise<BaseDeTest> {
  const url = urlDeTest();
  const schema = 'socle_' + randomBytes(6).toString('hex');
  const racine = creerPool(url, {}, { max: 1 });
  await racine.query(`DO $$ BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = '${PROPRIETAIRE_DE_TEST}') THEN
      CREATE ROLE ${PROPRIETAIRE_DE_TEST} LOGIN CREATEROLE NOSUPERUSER NOBYPASSRLS;
    END IF; END $$`);
  await racine.query(`CREATE SCHEMA ${schema} AUTHORIZATION ${PROPRIETAIRE_DE_TEST}`);
  await racine.end();
  const u = new URL(url);
  u.username = PROPRIETAIRE_DE_TEST;
  u.password = '';
  const urlProprietaire = u.toString();
  await demarrerUnServeurQuiConnait(urlProprietaire, mode, schema, jusqua);
  const admin = creerPool(url, {}, { schema, max: 2 });
  const pools = new Map<ModuleOuProprietaire, pg.Pool>();
  const module = (m: ModuleOuProprietaire): pg.Pool => {
    let p = pools.get(m);
    if (!p) { p = creerPoolModule(urlProprietaire, m, mode, { schema }); pools.set(m, p); }
    return p;
  };
  return {
    mode, schema, url, urlProprietaire, admin, module,
    async fin() {
      for (const p of pools.values()) await p.end();
      await admin.query(`DROP SCHEMA ${schema} CASCADE`);
      await admin.end();
    },
  };
}

/** Ce que fait au démarrage un serveur qui ne connaît que les migrations 1 à `jusqua` (installation.ts) : il les joue,
 *  puis donne les droits. Rend le nombre de migrations jouées. La migration de « Quitter » ne change aucun droit
 *  (roles.ts). */
/** Les tables du schéma courant. */
async function tablesDe(c: pg.Pool | pg.ClientBase): Promise<string[]> {
  // pg_tables, et non information_schema : ses droits, jugés table par table, buteraient sur une table d'un autre schéma
  // qu'une autre suite efface au même moment.
  return (await c.query<{ t: string }>('SELECT tablename AS t FROM pg_tables WHERE schemaname = current_schema() ORDER BY 1'))
    .rows.map((l) => l.t);
}

/** Les droits d'aujourd'hui, sans les tables, les colonnes ni les fonctions créées par les migrations qu'un serveur plus
 *  ancien ne connaît pas (celles à partir de la place `jusqua`, ici le journal des départs et `cloison_a_un_cercle` ;
 *  depuis l'intégration 3, aussi `texte_version` et la colonne `portrait_dimanche.nettes_avant` du lot 3) : ceux que
 *  ce serveur donnait. Une colonne ajoutée à une table connue (`ALTER TABLE … ADD COLUMN`) sort des droits par
 *  colonne ; un droit qui n'en garde aucune part. */
function droitsDUnServeurQuiConnait(jusqua: number): typeof DROITS {
  const apres = lireMigrations().slice(jusqua);
  const inconnues = new Set(apres.flatMap((x) => [...x.sql.matchAll(/^CREATE TABLE (\w+)/gm)].map((t) => t[1])));
  const fonctions = new Set(apres.flatMap((x) => [...x.sql.matchAll(/^CREATE FUNCTION (\w+)\(/gm)].map((t) => t[1])));
  const colonnes = new Map<string, Set<string>>();
  // Limite : une colonne par instruction, l'instruction sur une seule ligne, au début de la ligne (`ALTER TABLE t ADD
  // COLUMN [IF NOT EXISTS] c …`). Une instruction qui ajoute deux colonnes, ou qui passe à la ligne avant le nom de la
  // colonne, n'en ferait voir que la première, ou aucune (revue de la première partie de l'intégration 3, remarque 2).
  for (const [, t, col] of apres.flatMap((x) => [...x.sql.matchAll(/^ALTER TABLE (\w+) ADD COLUMN (?:IF NOT EXISTS )?(\w+)/gm)])) {
    colonnes.set(t as string, (colonnes.get(t as string) ?? new Set<string>()).add(col as string));
  }
  const sansColonnesInconnues = (t: string, droits: string[]): string[] => droits.flatMap((dr) => {
    const m = /^(\w+)\((.*)\)$/.exec(dr);
    const ici = colonnes.get(t);
    if (!m || !ici) return [dr];
    const restent = (m[2] as string).split(',').map((x) => x.trim()).filter((x) => !ici.has(x));
    return restent.length === 0 ? [] : [`${m[1]}(${restent.join(', ')})`];
  });
  return Object.fromEntries(Object.entries(DROITS).map(([module, d]) => [module, {
    ...d,
    tables: Object.fromEntries(Object.entries(d.tables).filter(([t]) => !inconnues.has(t))
      .map(([t, dr]) => [t, sansColonnesInconnues(t, dr)])),
    fonctions: d.fonctions.filter((f) => !fonctions.has(f.slice(0, f.indexOf('(')))),
  }])) as typeof DROITS;
}

async function demarrerUnServeurQuiConnait(urlProprietaire: string, mode: ModeRoles, schema: string, jusqua: number): Promise<number> {
  const p = creerPoolModule(urlProprietaire, 'proprietaire', mode, { schema, max: 1 });
  try {
    const n = await jouerMigrations(p, lireMigrations().slice(0, jusqua));
    if (mode === 'roles') {
      const c = await p.connect();
      try {
        await c.query('BEGIN');
        await creerRoles(c);
        await appliquerDroits(c, droitsDUnServeurQuiConnait(jusqua));
        await c.query('COMMIT');
      } finally {
        c.release();
      }
    }
    return n;
  } finally {
    await p.end();
  }
}

/** La place de la migration de « Quitter » : trouvée par son nom, jamais par son numéro (le gardien le fixe à la fusion). */
const QUITTER = lireMigrations().findIndex((x) => x.nom.endsWith('-quitter.sql'));

for (const mode of ['roles', 'repli'] as ModeRoles[]) {
  describe(`La migration de « Quitter » sur une base amenée juste avant elle, avec des joueurs inventés, mode « ${mode} »`, () => {
    let base: BaseDeTest;
    let s: ServeurDeTest | undefined;
    before(async () => {
      base = await baseAmeneeA(mode, QUITTER);
    });
    after(async () => {
      await s?.fin();
      await base?.fin();
    });

    test('jouée sur la base d’avant, elle ne change rien de ce qui existe ; un départ pose la marque ; un ancien serveur qui redémarre ensuite ne casse rien', async () => {
      assert.ok(QUITTER > 0, 'la migration de « Quitter » existe');
      assert.equal(lireMigrations().filter((x) => x.nom.endsWith('-quitter.sql')).length, 1);
      assert.equal((await base.admin.query('SELECT 1 FROM migration')).rowCount, QUITTER);
      await contenuPublic(base);
      const instant = A_PARIS(JOURS.mardi, 10);
      const inventes = await inventerJoueurs({ jeu: base.module('jeu'), comptes: base.module('comptes') },
        { reponses: CLE_REPONSES_TEST, identites: CLE_IDENTITES_TEST },
        { graine: 'lot7-migration-quitter-essai', joueurs: 4, cercle: 'Famille-L7M', jusqua: JOURS.mardi, instant });
      const thomas = inventes.joueurs[0] as { readonly id: string };
      // Avant elle, l'objet n'existe pas : la base le refuse.
      await assert.rejects(commeJoueur(base, thomas.id, (c) => c.query("INSERT INTO vu (joueur_id, objet) VALUES ($1, 'cercle_quitte')", [thomas.id])),
        (e: { code?: string }) => e.code === '23514');
      const connues = (await tablesDe(base.admin)).filter((t) => t !== 'migration');
      const avant = await toutLeContenu(base, connues);

      // Le nouveau serveur démarre : elle se joue (avec celles qui la suivent), et rien de ce qui existe ne change.
      await installerBase(base.urlProprietaire, mode, { schema: base.schema });
      assert.deepEqual((await base.admin.query<{ numero: number }>('SELECT numero FROM migration ORDER BY numero')).rows.map((l) => l.numero),
        Array.from({ length: lireMigrations().length }, (_x, i) => i + 1));
      assert.equal(await toutLeContenu(base, connues), avant);

      // Un départ, par le vrai serveur : la marque est posée.
      s = await serveurDeTest(base, instant, CLES);
      const jeton = await enTransaction(base.module('comptes'), {}, (c) =>
        ouvrirSession(c, (s as ServeurDeTest).config.secretSession as Buffer, thomas.id, new Date('2027-04-01T00:00:00Z')));
      const r = await s.demande('POST', '/api/cercle/quitter', { jeton, corps: { cercle: inventes.cercle, confirmation: 'quitter' } });
      assert.deepEqual(r.json.donnees, { quitte: true });
      assert.deepEqual((await s.demande('GET', '/api/etat', { jeton })).json.donnees.parcours, { etape: 'nommer_cercle', premierCercle: false });
      await s.fin();
      s = undefined;

      // Un ancien serveur redémarre : il ne connaît que celles d'avant. Il n'en joue aucune, ne bute pas sur celle-ci, et
      // redonne les mêmes droits ; la marque reste, et le cercle des trois autres aussi.
      assert.equal(await demarrerUnServeurQuiConnait(base.urlProprietaire, mode, base.schema, QUITTER), 0);
      assert.equal((await base.admin.query("SELECT 1 FROM vu WHERE joueur_id = $1 AND objet = 'cercle_quitte'", [thomas.id])).rowCount, 1);
      assert.equal((await base.admin.query('SELECT 1 FROM membre WHERE cercle_id = $1', [inventes.cercle])).rowCount, 3);
      // Puis le nouveau, de nouveau : rien à rejouer.
      assert.equal(await jouerMigrationsDuProprietaire(base, mode), 0);
    });
  });
}

// ------------------------------------------------------------------------------------------------------------------
// Le cercle vide et une entrée au même instant (revue de code du lot 7, constat 1) : le dernier membre vient de partir,
// par « Quitter » ou par « Tout effacer », et un invité entre au même moment, avant que le ménage n'efface le cercle
// resté vide. Le ménage prend le verrou du cercle, celui de l'entrée : il attend qu'elle finisse, voit le nouveau venu,
// et ne touche à rien. L'entrée est tenue ouverte par une transaction au nom de l'invité, comme la fait la base pour
// toute entrée (membre_avant_entree), pour que l'ordre soit le même à chaque essai.

for (const mode of ['roles', 'repli'] as ModeRoles[]) {
  describe(`Le cercle resté vide et une entrée au même instant, mode « ${mode} »`, () => {
    let base: BaseDeTest;
    /** Les entrées encore tenues : un test qui échoue avant de les valider les laisse ouvertes, et la fin les annule. */
    const tenues = new Set<pg.PoolClient>();
    before(async () => {
      base = await baseDeTest(mode);
      await contenuPublic(base);
    });
    after(async () => {
      for (const c of tenues) {
        await c.query('ROLLBACK').catch(() => undefined);
        c.release();
      }
      await base?.fin();
    });

    /** L'entrée de l'invité, tenue ouverte : sa place est écrite, pas encore validée. Dans un cercle qui a encore un
     *  membre, par son lien, lié à lui dans la même transaction (comme `entrer`, aides.ts). */
    const entreeTenue = async (invite: Joueur, cercle: string, lien?: Invitation) => {
      const c = await base.module('jeu').connect();
      tenues.add(c);
      await c.query('BEGIN');
      await c.query("SELECT set_config('elenchos.joueur', $1, true)", [invite.id]);
      if (lien !== undefined) {
        await c.query("SELECT set_config('elenchos.jeton', $1, true)", [lien.jeton]);
        await c.query('UPDATE invitation SET invite_joueur_id = $1, lie_le = now() WHERE empreinte_jeton = $2', [invite.id, lien.jeton]);
      }
      await c.query(`INSERT INTO membre (id, cercle_id, joueur_id, rond, createur, arrive_le) VALUES ($1, $2, $3, $4, false, now())`,
        [randomUUID(), cercle, invite.id, invite.rond]);
      return {
        async valider() {
          await c.query('COMMIT');
          tenues.delete(c);
          c.release();
        },
      };
    };
    /** Une promesse, et si elle a fini. */
    const suivre = <T>(p: Promise<T>) => {
      const etat = { fini: false };
      return { etat, promesse: p.finally(() => { etat.fini = true; }) };
    };
    const places = async (cercle: string) =>
      (await base.admin.query<{ joueur_id: string }>('SELECT joueur_id FROM membre WHERE cercle_id = $1', [cercle])).rows.map((l) => l.joueur_id);
    const existe = async (cercle: string) => (await base.admin.query('SELECT 1 FROM cercle WHERE id = $1', [cercle])).rowCount === 1;

    test('« Quitter » : Sam, seul membre, vient de partir, Tom entre au même moment ; le ménage attend l’entrée, et Tom reste dans son cercle', async () => {
      const sam = await nouveauJoueur(base, 'Sam-L7V1', 'S');
      const tom = await nouveauJoueur(base, 'Tom-L7V1', 'T');
      const cercle = await creerCercle(base, sam, 'Vide-L7V1');
      // Le premier temps de « Quitter », au nom de Sam : sa place part.
      await commeJoueur(base, sam.id, (c) => c.query('DELETE FROM membre WHERE joueur_id = $1 AND cercle_id = $2', [sam.id, cercle.id]));
      assert.deepEqual(await places(cercle.id), []);
      const entree = await entreeTenue(tom, cercle.id);
      // Le second temps, sous le module du ménage : il attend la fin de l'entrée.
      const menage = suivre(effacerCercleQuitte(base.module('menage'), cercle.id, new Date()));
      await new Promise((r) => setTimeout(r, 400));
      assert.equal(menage.etat.fini, false, 'le ménage attend l’entrée');
      await entree.valider();
      assert.equal(await menage.promesse, false, 'le cercle n’est pas effacé');
      assert.ok(await existe(cercle.id));
      assert.deepEqual(await places(cercle.id), [tom.id]);
    });

    test('« Tout effacer » : Zoé, seule membre, est effacée pendant qu’Ugo entre ; Ugo reste dans son cercle', async () => {
      const zoe = await nouveauJoueur(base, 'Zoe-L7V1', 'Z');
      const ugo = await nouveauJoueur(base, 'Ugo-L7V1', 'U');
      const cercle = await creerCercle(base, zoe, 'Vide-L7V2');
      // Le premier temps de « Tout effacer », au nom de Zoé (routes/reglages.ts) : ses places partent.
      await commeJoueur(base, zoe.id, (c) => c.query('DELETE FROM membre WHERE joueur_id = $1', [zoe.id]));
      const entree = await entreeTenue(ugo, cercle.id);
      const menage = suivre(toutEffacer(base.module('menage'), zoe.id, new Date(), [cercle.id]));
      await new Promise((r) => setTimeout(r, 400));
      assert.equal(menage.etat.fini, false, 'le ménage attend l’entrée');
      await entree.valider();
      assert.deepEqual(await menage.promesse, { joueurEfface: true, cerclesEffaces: 0 });
      assert.ok(await existe(cercle.id));
      assert.deepEqual(await places(cercle.id), [ugo.id]);
      assert.deepEqual(await restesDuJoueur(base.module('menage'), zoe.id), []);
    });

    test('« Quitter » envoyé avec le numéro du cercle en majuscules, pendant que Rémi y entre par le lien de Paule : le départ attend l’entrée, et Rémi reste', async () => {
      const noe = await nouveauJoueur(base, 'Noe-L7V4', 'N');
      const paule = await nouveauJoueur(base, 'Paule-L7V4', 'P');
      const remi = await nouveauJoueur(base, 'Remi-L7V4', 'R');
      const cercle = await creerCercle(base, noe, 'Vide-L7V4');
      await entrer(base, cercle, await inviter(base, cercle, noe), paule);
      const s = await serveurDeTest(base, new Date(), CLES);
      try {
        const jeton = await enTransaction(base.module('comptes'), {}, (c) =>
          ouvrirSession(c, s.config.secretSession as Buffer, noe.id, new Date(Date.now() + 86_400_000)));
        // Le lien de Paule, et non celui de Noé : rien d'autre que le verrou du cercle ne fait attendre le départ de Noé
        // (ses liens à lui partent avec sa place, et attendraient la ligne tenue par l'entrée).
        const entree = await entreeTenue(remi, cercle.id, await inviter(base, cercle, paule));
        const depart = suivre(s.demande('POST', '/api/cercle/quitter', { jeton, corps: { cercle: cercle.id.toUpperCase(), confirmation: 'quitter' } }));
        await new Promise((r) => setTimeout(r, 400));
        assert.equal(depart.etat.fini, false, 'le départ attend l’entrée');
        assert.deepEqual((await places(cercle.id)).sort(), [noe.id, paule.id].sort(), 'la place de Noé est encore là');
        await entree.valider();
        const r = await depart.promesse;
        assert.deepEqual([r.statut, r.json.donnees], [200, { quitte: true }]);
        assert.ok(await existe(cercle.id));
        assert.deepEqual((await places(cercle.id)).sort(), [paule.id, remi.id].sort());
      } finally {
        await s.fin();
      }
    });

    test('le ménage en panne au second temps de « Quitter » : le départ d’Olga est fait, la réponse dit « quitte », le journal n’a que le type de l’erreur ; le ménage du jour efface ensuite le cercle', async () => {
      const olga = await nouveauJoueur(base, 'Olga-L7V5', 'O');
      const cercle = await creerCercle(base, olga, 'Vide-L7V5');
      const s = await serveurDeTest(base, new Date(), CLES);
      const menage = base.module('menage');
      const connect = menage.connect;
      try {
        const jeton = await enTransaction(base.module('comptes'), {}, (c) =>
          ouvrirSession(c, s.config.secretSession as Buffer, olga.id, new Date(Date.now() + 86_400_000)));
        // Le module du ménage ne répond plus (une connexion refusée), le temps de la demande.
        menage.connect = (async () => { throw Object.assign(new Error('panne inventée'), { code: 'ECONNREFUSED' }); }) as typeof menage.connect;
        const r = await s.demande('POST', '/api/cercle/quitter', { jeton, corps: { cercle: cercle.id, confirmation: 'quitter' } });
        menage.connect = connect;
        assert.deepEqual([r.statut, r.json.donnees], [200, { quitte: true }]);
        assert.deepEqual(await places(cercle.id), [], 'sa place est partie');
        assert.ok(await existe(cercle.id), 'le cercle, vide, attend le ménage');
        const lignes = s.journal.filter((l) => l.includes('"effacement"'));
        assert.equal(lignes.length, 2, 'deux essais, deux lignes');
        for (const l of lignes) {
          assert.deepEqual(JSON.parse(l).erreur, 'ECONNREFUSED');
          for (const id of [olga.id, cercle.id]) assert.ok(!l.includes(id), 'aucun identifiant au journal');
        }
        assert.equal((await passerLeMenage(menage, new Date())).cerclesVides, 1);
        assert.equal(await existe(cercle.id), false);
      } finally {
        menage.connect = connect;
        await s.fin();
      }
    });

    test('le ménage de chaque jour : Yves, seul membre, est parti sans que son cercle soit effacé, et Ève y entre pendant le ménage ; Ève reste', async () => {
      const yves = await nouveauJoueur(base, 'Yves-L7V1', 'Y');
      const eve = await nouveauJoueur(base, 'Eve-L7V1', 'E');
      const cercle = await creerCercle(base, yves, 'Vide-L7V3');
      await commeJoueur(base, yves.id, (c) => c.query('DELETE FROM membre WHERE joueur_id = $1', [yves.id]));
      const entree = await entreeTenue(eve, cercle.id);
      const menage = suivre(passerLeMenage(base.module('menage'), new Date()));
      await new Promise((r) => setTimeout(r, 400));
      assert.equal(menage.etat.fini, false, 'le ménage attend l’entrée');
      await entree.valider();
      assert.equal((await menage.promesse).cerclesVides, 0);
      assert.ok(await existe(cercle.id));
      assert.deepEqual(await places(cercle.id), [eve.id]);
    });
  });
}

async function jouerMigrationsDuProprietaire(base: BaseDeTest, mode: ModeRoles): Promise<number> {
  const p = creerPoolModule(base.urlProprietaire, 'proprietaire', mode, { schema: base.schema, max: 1 });
  try {
    return await jouerMigrations(p, lireMigrations());
  } finally {
    await p.end();
  }
}

// ------------------------------------------------------------------------------------------------------------------
// Le journal des départs (migration `…-departs.sql` ; P-32, élargi aux départs par Juridique) et une sauvegarde
// restaurée, sur une base inventée, avec une vraie sauvegarde et une vraie restauration (pg_dump et pg_restore, comme une
// copie de l'hébergeur) : la procédure de src/base/LISEZMOI.md, « Restaurer une sauvegarde », geste par geste. Après la
// sauvegarde, Hugo quitte « Amis » et « Seul », et Paul efface tout. Restaurée, la copie les ramène : Hugo dans ses deux
// cercles, avec son Pas de Côté ; « Seul » avec son histoire ; Paul. Rejoués dans l'ordre deux jours plus tard, les deux
// journaux lus avant la restauration refont l'effacement, puis les départs, chaque ligne avec sa date d'origine.

for (const mode of ['roles', 'repli'] as ModeRoles[]) {
  describe(`Le journal des départs, et une sauvegarde restaurée, mode « ${mode} »`, () => {
    let base: BaseDeTest;
    let m: Monde;
    let s: ServeurDeTest;
    let dossier = '';
    let lus: JournauxLus;
    let service: ListeDeCercles<'en_service'>;
    const instant = new Date(MARDI_MIDI);
    const plusTard = A_PARIS('2026-10-22', 10); // le jeudi : le rejeu ne date rien de son propre jour
    const copie = () => join(dossier, 'copie.dump');
    const sessionDe = (joueur: string) => enTransaction(base.module('comptes'), {}, (c) =>
      ouvrirSession(c, s.config.secretSession as Buffer, joueur, new Date('2027-04-01T00:00:00Z')));
    const compter = async (sql: string, v: unknown[] = []) => (await base.admin.query(sql, v)).rowCount;
    const journalDesDeparts = async () => (await base.admin.query<{ membre_id: string; joueur_id: string; cercle_id: string; le: string }>(
      'SELECT membre_id, joueur_id, cercle_id, parti_le::text AS le FROM depart ORDER BY cercle_id')).rows.map((l) => ({ ...l }));
    const attendus = () => [m.b, m.c].sort((x, y) => x.id.localeCompare(y.id))
      .map((k) => ({ membre_id: k.membres.get(m.hugo.id), joueur_id: m.hugo.id, cercle_id: k.id, le: JOURS.mardi }));
    const placesDeHugo = (cercles: string[]) =>
      compter('SELECT 1 FROM membre WHERE joueur_id = $1 AND cercle_id = ANY ($2::uuid[])', [m.hugo.id, cercles]);

    before(async () => {
      base = await baseDeTest(mode);
      m = await peupler(base);
      s = await serveurDeTest(base, instant, CLES);
      dossier = mkdtempSync(join(tmpdir(), 'elenchos-lot7-copie-'));
    });
    after(async () => {
      await s?.fin();
      await base?.fin();
      if (dossier !== '') rmSync(dossier, { recursive: true, force: true });
    });

    test('après une sauvegarde, Hugo quitte « Amis » et « Seul », Paul efface tout : le journal garde le joueur, le cercle et le jour', async () => {
      execFileSync('pg_dump', ['--dbname', base.url, '--schema', base.schema, '--format', 'custom', '--file', copie()]);
      for (const cercle of [m.b.id, m.c.id]) {
        const r = await s.demande('POST', '/api/cercle/quitter', { jeton: await sessionDe(m.hugo.id), corps: { cercle, confirmation: 'quitter' } });
        assert.deepEqual(r.json.donnees, { quitte: true });
      }
      const e = await s.demande('POST', '/api/tout-effacer', { jeton: await sessionDe(m.paul.id), corps: { confirmation: 'tout-effacer', apple: null } });
      assert.equal(e.json.donnees?.efface, true, e.texte);
      assert.deepEqual(await journalDesDeparts(), attendus());
      assert.equal(await compter('SELECT 1 FROM cercle WHERE id = $1', [m.c.id]), 0);
    });

    // Troisième tour : le joueur lit ses propres lignes, pour « Emporter mes données » (Juridique, art. 15), et rien de plus.
    test('le journal : le propriétaire le lit ; le jeu n’y écrit que la ligne du partant, et n’en relit que les siennes, sans les changer ; aucun autre module n’en voit rien', async () => {
      assert.equal((await base.module('proprietaire').query('SELECT 1 FROM depart')).rowCount, 2);
      const essai = (p: Promise<pg.QueryResult>) => p.then((r) => r.rowCount, (e: { code?: string }) => e.code);
      assert.equal(await essai(commeJoueur(base, m.hugo.id, (c) => c.query('SELECT * FROM depart'))), 2, 'Hugo lit ses deux départs');
      assert.equal(await essai(commeJoueur(base, m.marie.id, (c) => c.query('SELECT * FROM depart'))), 0, 'Marie n’en voit aucun');
      for (const sql of ['UPDATE depart SET parti_le = parti_le', 'DELETE FROM depart']) {
        assert.equal(await essai(commeJoueur(base, m.hugo.id, (c) => c.query(sql))), mode === 'roles' ? '42501' : 0, sql);
      }
      assert.equal(await essai(commeJoueur(base, m.hugo.id, (c) => c.query(
        'INSERT INTO depart (membre_id, joueur_id, cercle_id, parti_le) VALUES (gen_random_uuid(), $1, $2, $3)',
        [m.marie.id, m.a.id, JOURS.mardi]))), '42501', 'une ligne au nom d’un autre');
      for (const module of ['comptes', 'envoi', 'mesures'] as const) {
        assert.equal(await essai(enTransaction(base.module(module), {}, (c) => c.query('SELECT * FROM depart'))), mode === 'roles' ? '42501' : 0, module);
      }
      assert.equal(await compter('SELECT 1 FROM depart'), 2, 'rien n’a changé');
    });

    test('la copie restaurée les ramène : Hugo dans « Amis » et « Seul » avec son Pas de Côté, Paul ; ses journaux sont ceux de la copie', async () => {
      // Pour l'épreuve, une ligne inventée au journal des départs : Paul, effacé, y aurait laissé un départ. Le
      // rejeu ne la remettra pas : le journal des effacements la remplace.
      await base.admin.query('INSERT INTO depart (membre_id, joueur_id, cercle_id, parti_le) VALUES ($1, $2, $3, $4)',
        [randomUUID(), m.paul.id, m.a.id, JOURS.mardi]);
      // Geste 1 : avant de restaurer, lire les deux journaux de la base actuelle, sous le rôle propriétaire, et ses
      // cercles, sous le module du ménage.
      lus = await lireLesJournaux(base.module('proprietaire'));
      service = await lireLesCerclesEnService(base.module('menage'));
      assert.deepEqual([lus.effacements.sorte, lus.effacements.nombre, lus.effacements.lignes], ['effacements', 1, [{ joueur: m.paul.id, le: JOURS.mardi }]]);
      assert.deepEqual([lus.departs.sorte, lus.departs.nombre], ['departs', 3]);
      // Geste 2 : restaurer la copie, qui remplace tout (ici, le schéma de la base d'essai).
      await base.admin.query(`DROP SCHEMA ${base.schema} CASCADE`);
      execFileSync('pg_restore', ['--dbname', base.url, '--exit-on-error', copie()]);
      assert.equal(await placesDeHugo([m.b.id, m.c.id]), 2, 'sans le journal, il reviendrait dans les deux cercles');
      assert.equal(await compter('SELECT 1 FROM titre WHERE id = $1', [m.titres.pasDeCoteB]), 1, 'avec son Pas de Côté');
      assert.equal(await compter('SELECT 1 FROM joueur WHERE id = $1', [m.paul.id]), 1);
      assert.equal(await compter('SELECT 1 FROM depart'), 0, 'le journal est celui de la copie');
      assert.equal(await compter('SELECT 1 FROM effacement'), 0);
    });

    test('rejoués deux jours plus tard, les effacements d’abord, les journaux refont l’effacement de Paul puis les départs de Hugo ; une seconde fois, rien de plus', async () => {
      // Geste 3, les effacements : chaque ligne remise avec sa date d'origine, puis l'effacement comme « Tout effacer ».
      assert.deepEqual(await rejouerLesEffacements(base.module('menage'), lus.effacements, plusTard, service), [m.paul.id]);
      // Puis les départs, avec l'accroche de Deviner du serveur. La ligne inventée d'un joueur effacé ne revient pas au
      // journal : celui des effacements la remplace.
      const pools = { jeu: base.module('jeu'), comptes: base.module('comptes'), envoi: base.module('envoi') };
      const { avantDepart } = creerDeviner({
        pools, config: s.config, verificateur: null, journal: creerJournal(() => {}), gardeDesBadges: null, estCoupe: () => false,
      });
      const tous = { jeu: base.module('jeu'), menage: base.module('menage') };
      assert.deepEqual(await rejouerLesDeparts(tous, lus.departs, plusTard, service, avantDepart), { refaits: 2, cerclesEffaces: 1 });
      // Geste 4 : vérifier.
      assert.deepEqual(await restesDuJoueur(base.module('menage'), m.paul.id), []);
      assert.deepEqual((await base.admin.query('SELECT efface_le::text AS le FROM effacement')).rows.map((l: object) => ({ ...l })), [{ le: JOURS.mardi }]);
      assert.equal(await placesDeHugo([m.b.id, m.c.id]), 0);
      assert.equal(await placesDeHugo([m.a.id]), 1, 'il garde « Famille »');
      assert.equal(await compter('SELECT 1 FROM titre WHERE id = $1', [m.titres.pasDeCoteB]), 0, 'son Pas de Côté est de nouveau effacé');
      assert.deepEqual(await compter('SELECT 1 FROM cercle WHERE id = $1', [m.c.id]), 0, '« Seul » part de nouveau avec son histoire');
      assert.deepEqual(await journalDesDeparts(), attendus(), 'chaque ligne revient avec sa date d’origine');
      assert.deepEqual(await rejouerLesEffacements(base.module('menage'), lus.effacements, plusTard, service), []);
      assert.deepEqual(await rejouerLesDeparts(tous, lus.departs, plusTard, service, avantDepart), { refaits: 0, cerclesEffaces: 0 });
      assert.deepEqual(await journalDesDeparts(), attendus());
    });

    test('« Tout effacer » emporte ses lignes du journal des départs : il ne reste rien de lui', async () => {
      const r = await s.demande('POST', '/api/tout-effacer', { jeton: await sessionDe(m.hugo.id), corps: { confirmation: 'tout-effacer', apple: null } });
      assert.equal(r.json.donnees?.efface, true, r.texte);
      assert.equal(await compter('SELECT 1 FROM depart WHERE joueur_id = $1', [m.hugo.id]), 0);
      assert.deepEqual(await restesDuJoueur(base.module('menage'), m.hugo.id), []);
    });
  });
}

// ------------------------------------------------------------------------------------------------------------------
// Le rejeu ne retire que la place notée (revue de code du lot 7, second tour, constat 1 ; Juridique,
// docs/etape-6/rapports/heure-du-depart-juridique.md). Par les vraies routes : « Quitter », et le retour par un lien
// (`POST /api/inviter`, `POST /api/lien`, les trois textes du défi, `POST /api/rejoindre`) ; une vraie sauvegarde, une
// vraie restauration. Le lundi, Max quitte « Rejeu » ; le mardi, il y revient par un lien. Le mardi, Noa le quitte et y
// revient le même jour ; Ivo y entre par un lien. La copie est prise. Puis Ivo quitte le cercle. Restaurée, rejouée :
// Max et Noa gardent leur nouvelle place ; celle d'Ivo, que la copie contient, est retirée.

for (const mode of ['roles', 'repli'] as ModeRoles[]) {
  describe(`Le rejeu d’un départ ne retire que la place notée (revue du second tour, constat 1), mode « ${mode} »`, () => {
    let base: BaseDeTest;
    let s: ServeurDeTest;
    let dossier = '';
    let cercle = '';
    let entree: string[] = [];
    let lus: JournauxLus;
    let service: ListeDeCercles<'en_service'>;
    let bilan: { refaits: number; cerclesEffaces: number } = { refaits: -1, cerclesEffaces: -1 };
    const J = {} as Record<'Ada' | 'Max' | 'Noa' | 'Ivo', Joueur>;
    /** Les places de chacun : la première, puis celle du retour. */
    const places = {} as Record<'Max' | 'Noa' | 'Ivo', string[]>;
    const copie = () => join(dossier, 'copie.dump');
    const jeton = (j: Joueur) => enTransaction(base.module('comptes'), {}, (c) =>
      ouvrirSession(c, s.config.secretSession as Buffer, j.id, new Date('2027-04-01T00:00:00Z')));
    const placeDe = async (j: Joueur) => (await base.admin.query<{ id: string }>(
      'SELECT id FROM membre WHERE joueur_id = $1 AND cercle_id = $2', [j.id, cercle])).rows.map((l) => l.id);
    const quitter = async (j: Joueur) => {
      const r = await s.demande('POST', '/api/cercle/quitter', { jeton: await jeton(j), corps: { cercle, confirmation: 'quitter' } });
      assert.deepEqual(r.json.donnees, { quitte: true }, r.texte);
    };
    /** Par le lien d'Ada : le lien, les trois textes du défi, puis Rejoindre. Rend la place neuve. */
    const parLeLien = async (j: Joueur) => {
      const inv = await s.demande('POST', '/api/inviter', { jeton: await jeton(J.Ada), corps: { cercle, accordVersion: '1' } });
      assert.equal(inv.statut, 200, inv.texte);
      const lien = (inv.json.donnees.lien as string).split('#lien=')[1] as string;
      const jt = await jeton(j);
      assert.equal((await s.demande('POST', '/api/lien', { jeton: jt, corps: { jeton: lien } })).json.donnees.etat, 'ouvert');
      for (const [i, t] of entree.entries()) {
        const deja = (await base.admin.query('SELECT 1 FROM reponse WHERE joueur_id = $1 AND texte_id = $2', [j.id, t])).rowCount === 1;
        const r = await s.demande('POST', '/api/entree/repondre', {
          jeton: jt, corps: { texte: t, reponse: deja ? null : { position: 4, raison: 1 }, pari: 3, jeton: i === 0 ? lien : null } });
        assert.equal(r.statut, 200, r.texte);
      }
      const r = await s.demande('POST', '/api/rejoindre', { jeton: jt, corps: { pseudo: null } });
      assert.equal(r.json.donnees?.cercle?.id, cercle, r.texte);
      const [place] = await placeDe(j);
      return place as string;
    };

    before(async () => {
      base = await baseDeTest(mode);
      await contenuPublic(base);
      s = await serveurDeTest(base, A_PARIS(JOURS.lundi, 10), CLES);
      for (const nom of ['Ada', 'Max', 'Noa', 'Ivo'] as const) J[nom] = await nouveauJoueur(base, `${nom}-R1`, nom[0] as string);
      const k = await creerCercle(base, J.Ada, 'Rejeu-R1');
      cercle = k.id;
      for (const nom of ['Max', 'Noa'] as const) places[nom] = [await entrer(base, k, await inviter(base, k, J.Ada), J[nom])];
      const l = (await base.admin.query<{ e1: string; e2: string; e3: string }>(
        'SELECT entree_1 AS e1, entree_2 AS e2, entree_3 AS e3 FROM cercle WHERE id = $1', [cercle])).rows[0];
      entree = [l?.e1, l?.e2, l?.e3] as string[];
      // Ada, l'invitante, a répondu aux trois textes d'entrée : chaque pari du défi se juge sur sa réponse.
      for (const t of entree) await commeJoueur(base, J.Ada.id, (c) => repondre(c, J.Ada, t, { position: 2, raison: 1 }, 'entree'));
      dossier = mkdtempSync(join(tmpdir(), 'elenchos-lot7-rejeu-'));
    });
    after(async () => {
      await s?.fin();
      await base?.fin();
      if (dossier !== '') rmSync(dossier, { recursive: true, force: true });
    });

    test('lundi, Max part ; mardi, il revient par un lien, Noa part et revient, Ivo entre ; la copie ; puis Ivo part', async () => {
      await quitter(J.Max);
      s.horloge.regler(A_PARIS(JOURS.mardi, 9));
      places.Max.push(await parLeLien(J.Max));
      await quitter(J.Noa);
      places.Noa.push(await parLeLien(J.Noa));
      places.Ivo = [await parLeLien(J.Ivo)];
      assert.notEqual(places.Max[1], places.Max[0], 'chaque entrée crée une place neuve');
      assert.notEqual(places.Noa[1], places.Noa[0]);
      execFileSync('pg_dump', ['--dbname', base.url, '--schema', base.schema, '--format', 'custom', '--file', copie()]);
      s.horloge.regler(A_PARIS(JOURS.mardi, 15));
      await quitter(J.Ivo);
      assert.deepEqual((await base.admin.query<{ membre_id: string; joueur_id: string; le: string }>(
        'SELECT membre_id, joueur_id, parti_le::text AS le FROM depart ORDER BY parti_le, joueur_id')).rows.map((x) => ({ ...x })),
        [{ membre_id: places.Max[0], joueur_id: J.Max.id, le: JOURS.lundi },
          ...[{ membre_id: places.Noa[0], joueur_id: J.Noa.id, le: JOURS.mardi }, { membre_id: places.Ivo[0], joueur_id: J.Ivo.id, le: JOURS.mardi }]
            .sort((x, y) => x.joueur_id.localeCompare(y.joueur_id))],
        'le journal note la place quittée, et le jour');
    });

    test('restaurée, la copie ramène Ivo ; rejoués le jeudi, les départs ne refont que le sien', async () => {
      lus = await lireLesJournaux(base.module('proprietaire'));
      service = await lireLesCerclesEnService(base.module('menage'));
      assert.equal(lus.departs.nombre, 3);
      await base.admin.query(`DROP SCHEMA ${base.schema} CASCADE`);
      execFileSync('pg_restore', ['--dbname', base.url, '--exit-on-error', copie()]);
      assert.deepEqual(await placeDe(J.Ivo), places.Ivo, 'la copie contient la place d’Ivo');
      const pools = { jeu: base.module('jeu'), comptes: base.module('comptes'), envoi: base.module('envoi') };
      const { avantDepart } = creerDeviner({
        pools, config: s.config, verificateur: null, journal: creerJournal(() => {}), gardeDesBadges: null, estCoupe: () => false,
      });
      bilan = await rejouerLesDeparts({ jeu: base.module('jeu'), menage: base.module('menage') }, lus.departs, A_PARIS('2026-10-22', 10), service, avantDepart);
      assert.deepEqual(bilan, { refaits: 1, cerclesEffaces: 0 });
    });

    test('parti le lundi, revenu le mardi par un lien : sa nouvelle place reste', async () => {
      assert.deepEqual(await placeDe(J.Max), [places.Max[1]]);
    });

    test('parti et revenu le même jour : sa nouvelle place reste', async () => {
      assert.deepEqual(await placeDe(J.Noa), [places.Noa[1]]);
    });

    test('entré, parti, la copie prise entre les deux : sa place est retirée ; une seconde fois, le rejeu ne fait rien', async () => {
      assert.deepEqual(await placeDe(J.Ivo), []);
      assert.equal((await base.admin.query('SELECT 1 FROM depart')).rowCount, 3, 'chaque ligne revient au journal');
      const pools = { jeu: base.module('jeu'), comptes: base.module('comptes'), envoi: base.module('envoi') };
      const { avantDepart } = creerDeviner({
        pools, config: s.config, verificateur: null, journal: creerJournal(() => {}), gardeDesBadges: null, estCoupe: () => false,
      });
      assert.deepEqual(await rejouerLesDeparts({ jeu: base.module('jeu'), menage: base.module('menage') }, lus.departs, A_PARIS('2026-10-22', 11), service, avantDepart),
        { refaits: 0, cerclesEffaces: 0 });
      assert.deepEqual([await placeDe(J.Max), await placeDe(J.Noa)], [[places.Max[1]], [places.Noa[1]]]);
    });
  });
}

// ------------------------------------------------------------------------------------------------------------------
// Un cercle effacé depuis la copie ne revient pas (revue de code du lot 7, troisième tour, constat 1). L'interrupteur des
// cercles vides éteint, comme il est livré. Une vraie sauvegarde, une vraie restauration ; « Quitter » et « Tout effacer »
// par les vraies routes. La copie contient « Atelier », d'Eve et de Quentin, et « Témoin », de Tom et d'Ugo. Depuis,
// Quentin a quitté « Atelier », puis Eve, seule, a tout effacé, et le cercle est parti avec elle ; Tom et Ugo ont quitté
// « Témoin », qui reste vide, l'interrupteur éteint. Restaurée, rejouée : « Atelier » repart ; « Témoin », vide mais
// encore en service, reste, comme dans la base perdue.

for (const mode of ['roles', 'repli'] as ModeRoles[]) {
  describe(`Un cercle effacé depuis la copie ne revient pas (revue du troisième tour, constat 1), mode « ${mode} »`, () => {
    let base: BaseDeTest;
    let s: ServeurDeTest;
    let dossier = '';
    const J = {} as Record<'Eve' | 'Quentin' | 'Tom' | 'Ugo', Joueur>;
    let atelier = '';
    let temoin = '';
    let lus: JournauxLus;
    const plusTard = A_PARIS('2026-10-22', 10);
    const copie = () => join(dossier, 'copie.dump');
    const jeton = (j: Joueur) => enTransaction(base.module('comptes'), {}, (c) =>
      ouvrirSession(c, s.config.secretSession as Buffer, j.id, new Date('2027-04-01T00:00:00Z')));
    const existe = async (cercle: string) => (await base.admin.query('SELECT 1 FROM cercle WHERE id = $1', [cercle])).rowCount === 1;
    const membres = async (cercle: string) => (await base.admin.query('SELECT 1 FROM membre WHERE cercle_id = $1', [cercle])).rowCount;
    const quitter = async (j: Joueur, cercle: string) => {
      const r = await s.demande('POST', '/api/cercle/quitter', { jeton: await jeton(j), corps: { cercle, confirmation: 'quitter' } });
      assert.deepEqual(r.json.donnees, { quitte: true }, r.texte);
    };
    let avant = true;

    before(async () => {
      avant = basculerLesCerclesVides(false);
      base = await baseDeTest(mode);
      await contenuPublic(base);
      s = await serveurDeTest(base, new Date(MARDI_MIDI), CLES);
      dossier = mkdtempSync(join(tmpdir(), 'elenchos-lot7-disparus-'));
      for (const [nom, rond] of [['Eve', 'E'], ['Quentin', 'Q'], ['Tom', 'T'], ['Ugo', 'U']] as const) {
        J[nom] = await nouveauJoueur(base, `${nom}-R4`, rond);
      }
      const a = await creerCercle(base, J.Eve, 'Atelier R4');
      await entrer(base, a, await inviter(base, a, J.Eve), J.Quentin);
      const t = await creerCercle(base, J.Tom, 'Témoin R4');
      await entrer(base, t, await inviter(base, t, J.Tom), J.Ugo);
      atelier = a.id;
      temoin = t.id;
    });
    after(async () => {
      basculerLesCerclesVides(avant);
      await s?.fin();
      await base?.fin();
      if (dossier !== '') rmSync(dossier, { recursive: true, force: true });
    });

    test('après la sauvegarde : Quentin quitte « Atelier », Eve, seule, efface tout, et le cercle part ; « Témoin », quitté par Tom et Ugo, reste vide', async () => {
      execFileSync('pg_dump', ['--dbname', base.url, '--schema', base.schema, '--format', 'custom', '--file', copie()]);
      await quitter(J.Quentin, atelier);
      const r = await s.demande('POST', '/api/tout-effacer', { jeton: await jeton(J.Eve), corps: { confirmation: 'tout-effacer', apple: null } });
      assert.equal(r.json.donnees?.efface, true, r.texte);
      await quitter(J.Tom, temoin);
      await quitter(J.Ugo, temoin);
      assert.equal(await existe(atelier), false, '« Atelier » est parti avec Eve');
      assert.deepEqual([await existe(temoin), await membres(temoin)], [true, 0], '« Témoin » reste, vide : l’interrupteur est éteint');
    });

    test('restaurée, rejouée : les deux rejeux laissent « Atelier », vide ; la vérification le dit ; le passage à blanc le vise, seul ; effacé, la vérification est en ordre ; une seconde fois, rien', async () => {
      const menage = base.module('menage');
      // Geste 1 : les journaux, et la liste des cercles en service, étiquetée.
      lus = await lireLesJournaux(base.module('proprietaire'));
      const service = await lireLesCerclesEnService(menage);
      const choix = await lireLesChoix(menage);
      const liens = await lireLesLiens(menage);
      assert.deepEqual([service.sorte, service.nombre], ['en_service', service.ids.length]);
      assert.ok(service.ids.includes(temoin) && !service.ids.includes(atelier), JSON.stringify(service));
      // Geste 2 : restaurer, puis, avant tout rejeu, les deux listes de la copie.
      await base.admin.query(`DROP SCHEMA ${base.schema} CASCADE`);
      execFileSync('pg_restore', ['--dbname', base.url, '--exit-on-error', copie()]);
      assert.deepEqual([await membres(atelier), await membres(temoin)], [2, 2], 'la copie ramène les deux cercles, pleins');
      const deLaCopie = await lireLesCerclesDeLaCopie(menage);
      assert.deepEqual([deLaCopie.habites.ids, deLaCopie.dejaVides.ids], [[atelier, temoin].sort(), []]);
      const listes: ListesDeLaRestauration = { journaux: lus, enService: service, choix, liens, ...deLaCopie };
      // Geste 3 : les effacements (Eve ; « Atelier » reste, Quentin y est encore). Les départs ne sont pas encore
      // rejoués : le passage à blanc refuse.
      assert.deepEqual(await rejouerLesEffacements(menage, lus.effacements, plusTard, service), [J.Eve.id]);
      assert.equal(await existe(atelier), true, 'Quentin y est encore');
      await assert.rejects(viserLesCerclesDisparus(menage, listes), /les rejeux ne sont pas faits en entier \(0 joueurs à effacer, 3 départs à refaire\)/);
      // Puis les départs (Quentin, Tom, Ugo).
      const pools = { jeu: base.module('jeu'), comptes: base.module('comptes'), envoi: base.module('envoi') };
      const { avantDepart } = creerDeviner({
        pools, config: s.config, verificateur: null, journal: creerJournal(() => {}), gardeDesBadges: null, estCoupe: () => false,
      });
      assert.deepEqual(await rejouerLesDeparts({ jeu: base.module('jeu'), menage }, lus.departs, plusTard, service, avantDepart),
        { refaits: 3, cerclesEffaces: 0 });
      assert.deepEqual([await existe(atelier), await membres(atelier)], [true, 0], 'sans l’effacement des cercles disparus, « Atelier » reviendrait, vide');
      // La vérification, faite trop tôt, le dit (revue du cinquième tour, constat 3).
      assert.deepEqual(await verifierLaRestauration(menage, listes),
        { ok: false, effacesPasEnOrdre: 0, departsPasFaits: 0, revenusVides: [atelier], videsDeLaCopieHorsService: [], habitesHorsService: [], effacesEnService: [], sessionsHorsChoix: 0, abonnementsHorsChoix: 0, refusPasRetablis: 0, carteEnService: true, liensRouverts: 0, scoresDejaLus: 0 });
      // L'effacement des cercles disparus : le passage à blanc, ses nombres, puis le geste confirmé.
      const p = await viserLesCerclesDisparus(menage, listes);
      assert.deepEqual([p.vises.sorte, p.vises.ids, p.nombres], ['vises', [atelier], { copie: 2, enService: service.nombre, absentsDuService: 1, dejaPartis: 0, vises: 1 }]);
      assert.equal(await existe(atelier), true, 'le passage à blanc n’efface rien');
      assert.equal(await effacerLesCerclesDisparus(menage, { ...listes, confirmes: p.vises }, plusTard), 1);
      assert.equal(await existe(atelier), false, '« Atelier » repart, avec son histoire');
      assert.deepEqual([await existe(temoin), await membres(temoin)], [true, 0], '« Témoin », vide mais encore en service, reste');
      // Geste 4.
      assert.deepEqual(await verifierLaRestauration(menage, listes),
        { ok: true, effacesPasEnOrdre: 0, departsPasFaits: 0, revenusVides: [], videsDeLaCopieHorsService: [], habitesHorsService: [], effacesEnService: [], sessionsHorsChoix: 0, abonnementsHorsChoix: 0, refusPasRetablis: 0, carteEnService: true, liensRouverts: 0, scoresDejaLus: 0 });
      assert.deepEqual(await restesDuJoueur(menage, J.Eve.id), []);
      // Rejoué : plus rien n'est visé, et le geste, confirmé sur cette liste vide, n'efface rien.
      const encore = await viserLesCerclesDisparus(menage, listes);
      assert.deepEqual([encore.vises.ids, encore.nombres.vises], [[], 0], 'rejoué, plus rien n’est visé');
      assert.equal(await effacerLesCerclesDisparus(menage, { ...listes, confirmes: encore.vises }, plusTard), 0);
      assert.equal(await existe(temoin), true);
    });
  });
}

// ------------------------------------------------------------------------------------------------------------------
// Le rejeu des effacements laisse un cercle encore en service (revue de code du lot 7, sixième tour, constat 1).
// L'interrupteur des cercles vides éteint, comme il est livré. Une vraie sauvegarde, une vraie restauration ; « Quitter »
// et « Tout effacer » par les vraies routes. La copie contient « Solo », dont Ana est la seule membre, et « Seul », dont
// Zoé est la seule membre. Depuis, Ana a quitté « Solo », resté vide, puis elle a tout effacé ; Zoé a tout effacé, et
// « Seul » est parti avec elle. Restaurée, rejouée : « Solo », encore en service, reste, vide ; « Seul » repart.

for (const mode of ['roles', 'repli'] as ModeRoles[]) {
  describe(`Le rejeu des effacements laisse un cercle encore en service (revue du sixième tour, constat 1), mode « ${mode} »`, () => {
    let base: BaseDeTest;
    let s: ServeurDeTest;
    let dossier = '';
    const J = {} as Record<'Ana' | 'Zoe', Joueur>;
    let solo = '';
    let seul = '';
    let listes: ListesDeLaRestauration;
    const plusTard = A_PARIS('2026-10-22', 10);
    const copie = () => join(dossier, 'copie.dump');
    const jeton = (j: Joueur) => enTransaction(base.module('comptes'), {}, (c) =>
      ouvrirSession(c, s.config.secretSession as Buffer, j.id, new Date('2027-04-01T00:00:00Z')));
    const existe = async (cercle: string) => (await base.admin.query('SELECT 1 FROM cercle WHERE id = $1', [cercle])).rowCount === 1;
    const membres = async (cercle: string) => (await base.admin.query('SELECT 1 FROM membre WHERE cercle_id = $1', [cercle])).rowCount;
    const toutEffacerPar = async (j: Joueur) => {
      const r = await s.demande('POST', '/api/tout-effacer', { jeton: await jeton(j), corps: { confirmation: 'tout-effacer', apple: null } });
      assert.equal(r.json.donnees?.efface, true, r.texte);
    };
    let avant = true;

    before(async () => {
      avant = basculerLesCerclesVides(false);
      base = await baseDeTest(mode);
      await contenuPublic(base);
      s = await serveurDeTest(base, new Date(MARDI_MIDI), CLES);
      dossier = mkdtempSync(join(tmpdir(), 'elenchos-lot7-solo-'));
      J.Ana = await nouveauJoueur(base, 'Ana-S7', 'A');
      J.Zoe = await nouveauJoueur(base, 'Zoe-S7', 'Z');
      solo = (await creerCercle(base, J.Ana, 'Solo S7')).id;
      seul = (await creerCercle(base, J.Zoe, 'Seul S7')).id;
    });
    after(async () => {
      basculerLesCerclesVides(avant);
      await s?.fin();
      await base?.fin();
      if (dossier !== '') rmSync(dossier, { recursive: true, force: true });
    });

    test('après la sauvegarde : Ana quitte « Solo », qui reste, vide, puis efface tout ; Zoé efface tout, et « Seul » part', async () => {
      execFileSync('pg_dump', ['--dbname', base.url, '--schema', base.schema, '--format', 'custom', '--file', copie()]);
      const r = await s.demande('POST', '/api/cercle/quitter', { jeton: await jeton(J.Ana), corps: { cercle: solo, confirmation: 'quitter' } });
      assert.deepEqual(r.json.donnees, { quitte: true }, r.texte);
      assert.deepEqual([await existe(solo), await membres(solo)], [true, 0], '« Solo » reste, vide : l’interrupteur est éteint');
      await toutEffacerPar(J.Ana);
      await toutEffacerPar(J.Zoe);
      assert.deepEqual([await existe(solo), await existe(seul)], [true, false], '« Solo » reste ; « Seul » est parti avec Zoé');
    });

    test('restaurée, rejouée : le rejeu des effacements efface Ana et Zoé ; « Solo », dans la liste « en service », reste, vide ; « Seul » repart ; la vérification est en ordre', async () => {
      const menage = base.module('menage');
      const lus = await lireLesJournaux(base.module('proprietaire'));
      const enService = await lireLesCerclesEnService(menage);
      const choix = await lireLesChoix(menage);
      const liens = await lireLesLiens(menage);
      assert.ok(enService.ids.includes(solo) && !enService.ids.includes(seul), JSON.stringify(enService));
      assert.equal(lus.departs.nombre, 0, '« Tout effacer » a emporté la ligne du départ d’Ana');
      await base.admin.query(`DROP SCHEMA ${base.schema} CASCADE`);
      execFileSync('pg_restore', ['--dbname', base.url, '--exit-on-error', copie()]);
      assert.deepEqual([await membres(solo), await membres(seul)], [1, 1], 'la copie ramène Ana dans « Solo », Zoé dans « Seul »');
      listes = { journaux: lus, enService, choix, liens, ...(await lireLesCerclesDeLaCopie(menage)) };
      assert.deepEqual((await rejouerLesEffacements(menage, lus.effacements, plusTard, enService)).sort(), [J.Ana.id, J.Zoe.id].sort());
      assert.deepEqual([await existe(solo), await membres(solo)], [true, 0], '« Solo », encore en service, reste, vide');
      assert.equal(await existe(seul), false, '« Seul », qui n’était plus en service, repart avec Zoé');
      const pools = { jeu: base.module('jeu'), comptes: base.module('comptes'), envoi: base.module('envoi') };
      const { avantDepart } = creerDeviner({
        pools, config: s.config, verificateur: null, journal: creerJournal(() => {}), gardeDesBadges: null, estCoupe: () => false,
      });
      assert.deepEqual(await rejouerLesDeparts({ jeu: base.module('jeu'), menage }, lus.departs, plusTard, enService, avantDepart), { refaits: 0, cerclesEffaces: 0 });
      assert.deepEqual((await viserLesCerclesDisparus(menage, listes)).vises.ids, [], 'rien à effacer de plus');
      assert.deepEqual(await verifierLaRestauration(menage, listes),
        { ok: true, effacesPasEnOrdre: 0, departsPasFaits: 0, revenusVides: [], videsDeLaCopieHorsService: [], habitesHorsService: [], effacesEnService: [], sessionsHorsChoix: 0, abonnementsHorsChoix: 0, refusPasRetablis: 0, carteEnService: true, liensRouverts: 0, scoresDejaLus: 0 });
      assert.deepEqual([await restesDuJoueur(menage, J.Ana.id), await restesDuJoueur(menage, J.Zoe.id)], [[], []]);
    });

    test('le passage à blanc : « Seul », déjà parti avec le rejeu, compte dans « dejaPartis » ; « absentsDuService » vaut « vises » + « dejaPartis » (revue du sixième tour, constat 4)', async () => {
      const p = await viserLesCerclesDisparus(base.module('menage'), listes);
      assert.deepEqual([p.vises.ids, p.nombres], [[], { copie: 2, enService: listes.enService.nombre, absentsDuService: 1, dejaPartis: 1, vises: 0 }]);
      assert.equal(p.nombres.absentsDuService, p.nombres.vises + p.nombres.dejaPartis, 'sans demande expresse, la règle du LISEZMOI');
    });

    test('un cercle de la liste « en service » absent de la base : la vérification le dit, et n’est pas en ordre', async () => {
      await base.admin.query('DELETE FROM cercle WHERE id = $1', [solo]); // ce que faisait le rejeu sans la liste
      assert.deepEqual(await verifierLaRestauration(base.module('menage'), listes),
        { ok: false, effacesPasEnOrdre: 0, departsPasFaits: 0, revenusVides: [], videsDeLaCopieHorsService: [], habitesHorsService: [], effacesEnService: [solo], sessionsHorsChoix: 0, abonnementsHorsChoix: 0, refusPasRetablis: 0, carteEnService: true, liensRouverts: 0, scoresDejaLus: 0 });
    });
  });
}

// Le rejeu des départs garde lui aussi un cercle encore en service (revue de code du lot 7, septième tour, constat 1).
// L'interrupteur des cercles vides allumé, un départ refait vide le cercle et l'effacerait ; s'il est dans la liste
// « en service », il reste, comme au rejeu des effacements. La scène de la revue : un cas ordinaire, pas une panne.

for (const mode of ['roles', 'repli'] as ModeRoles[]) {
  describe(`Le rejeu des départs laisse un cercle encore en service (revue du septième tour, constat 1), mode « ${mode} »`, () => {
    let base: BaseDeTest;
    let s: ServeurDeTest;
    let dossier = '';
    const J = {} as Record<'Ana' | 'Bob', Joueur>;
    let clan = '';
    const plusTard = A_PARIS('2026-10-22', 10);
    const copie = () => join(dossier, 'copie.dump');
    const jeton = (j: Joueur) => enTransaction(base.module('comptes'), {}, (c) =>
      ouvrirSession(c, s.config.secretSession as Buffer, j.id, new Date('2027-04-01T00:00:00Z')));
    const existe = async (cercle: string) => (await base.admin.query('SELECT 1 FROM cercle WHERE id = $1', [cercle])).rowCount === 1;
    const membres = async (cercle: string) => (await base.admin.query('SELECT 1 FROM membre WHERE cercle_id = $1', [cercle])).rowCount;
    let avant = false;

    before(async () => {
      avant = basculerLesCerclesVides(true);
      base = await baseDeTest(mode);
      await contenuPublic(base);
      s = await serveurDeTest(base, new Date(MARDI_MIDI), CLES);
      dossier = mkdtempSync(join(tmpdir(), 'elenchos-lot7-clan-'));
      J.Ana = await nouveauJoueur(base, 'Ana-C8', 'A');
      J.Bob = await nouveauJoueur(base, 'Bob-C8', 'B');
    });
    after(async () => {
      basculerLesCerclesVides(avant);
      await s?.fin();
      await base?.fin();
      if (dossier !== '') rmSync(dossier, { recursive: true, force: true });
    });

    test('interrupteur allumé : la copie a Ana seule dans « Clan » ; depuis, Bob y entre, puis Ana le quitte ; rejoué, le départ d’Ana laisse « Clan », vide, et la vérification est en ordre', async () => {
      const k = await creerCercle(base, J.Ana, 'Clan C8');
      clan = k.id;
      execFileSync('pg_dump', ['--dbname', base.url, '--schema', base.schema, '--format', 'custom', '--file', copie()]);
      await entrer(base, k, await inviter(base, k, J.Ana), J.Bob);
      const r = await s.demande('POST', '/api/cercle/quitter', { jeton: await jeton(J.Ana), corps: { cercle: clan, confirmation: 'quitter' } });
      assert.deepEqual(r.json.donnees, { quitte: true }, r.texte);
      assert.equal(await membres(clan), 1, '« Clan » est en service, avec Bob');
      // Pas 1, puis la copie restaurée, puis ses listes.
      const menage = base.module('menage');
      const lus = await lireLesJournaux(base.module('proprietaire'));
      const enService = await lireLesCerclesEnService(menage);
      const choix = await lireLesChoix(menage);
      const liens = await lireLesLiens(menage);
      assert.ok(enService.ids.includes(clan));
      await base.admin.query(`DROP SCHEMA ${base.schema} CASCADE`);
      execFileSync('pg_restore', ['--dbname', base.url, '--exit-on-error', copie()]);
      assert.equal(await membres(clan), 1, 'la copie remet Ana seule dans « Clan »');
      const listes: ListesDeLaRestauration = { journaux: lus, enService, choix, liens, ...(await lireLesCerclesDeLaCopie(menage)) };
      assert.deepEqual(await rejouerLesEffacements(menage, lus.effacements, plusTard, enService), []);
      const pools = { jeu: base.module('jeu'), comptes: base.module('comptes'), envoi: base.module('envoi') };
      const { avantDepart } = creerDeviner({
        pools, config: s.config, verificateur: null, journal: creerJournal(() => {}), gardeDesBadges: null, estCoupe: () => false,
      });
      assert.deepEqual(await rejouerLesDeparts({ jeu: base.module('jeu'), menage }, lus.departs, plusTard, enService, avantDepart),
        { refaits: 1, cerclesEffaces: 0 });
      assert.deepEqual([await existe(clan), await membres(clan)], [true, 0], '« Clan », encore en service, reste, vide');
      assert.deepEqual((await viserLesCerclesDisparus(menage, listes)).vises.ids, []);
      assert.deepEqual(await verifierLaRestauration(menage, listes),
        { ok: true, effacesPasEnOrdre: 0, departsPasFaits: 0, revenusVides: [], videsDeLaCopieHorsService: [], habitesHorsService: [], effacesEnService: [], sessionsHorsChoix: 0, abonnementsHorsChoix: 0, refusPasRetablis: 0, carteEnService: true, liensRouverts: 0, scoresDejaLus: 0 });
    });
  });
}

// ------------------------------------------------------------------------------------------------------------------
// Les gardes de l'effacement des cercles disparus (revue de code du lot 7, quatrième tour, constat 1, et cinquième tour,
// constats 1 et 3). Ce geste efface pour de bon des cercles et leur histoire, ce que l'interrupteur garde pour le
// porteur : une liste fausse ne doit rien effacer. Sans sauvegarde, chaque test joue la scène à la main, indépendant des
// autres : il lit la liste « en service » (la base perdue), puis fait naître les cercles « de la copie » qui n'y sont
// pas, lit les deux listes de la copie, et vide à la main ce que les rejeux videraient. Un cas par test, chacun avec sa
// contre-épreuve (rapport du sixième tour) ; les trois premiers cas sont les sondes de la revue du cinquième tour.

for (const mode of ['roles', 'repli'] as ModeRoles[]) {
  describe(`Les gardes de l’effacement des cercles disparus (revues des quatrième et cinquième tours), mode « ${mode} »`, () => {
    let base: BaseDeTest;
    let n = 0;
    /** Le pas 1 : les deux journaux, la liste « en service » et la liste des choix, lus sur la base telle qu'elle est (la
     *  base perdue), à l'heure de la machine, ou à `lecture`. */
    const pas1 = async (lecture?: Date, b: BaseDeTest = base) => ({
      journaux: await lireLesJournaux(b.module('proprietaire'), lecture), enService: await lireLesCerclesEnService(b.module('menage'), lecture),
      choix: await lireLesChoix(b.module('menage'), lecture), liens: await lireLesLiens(b.module('menage'), lecture),
    });
    const plusTard = new Date(MARDI_MIDI);
    const menage = () => base.module('menage');
    const existe = async (cercle: string) => (await base.admin.query('SELECT 1 FROM cercle WHERE id = $1', [cercle])).rowCount === 1;
    /** Un cercle habité : son créateur, tiré pour lui. */
    const habite = async (nom: string) => {
      n += 1;
      const j = await nouveauJoueur(base, `${nom}-G6-${n}`, nom[0] as string);
      return (await creerCercle(base, j, `${nom} G6 ${n}`)).id;
    };
    const vider = (cercle: string) => base.admin.query('DELETE FROM membre WHERE cercle_id = $1', [cercle]);
    /** La scène ordinaire : « Témoin », en service, vidé depuis ; « Atelier », né dans la copie seule, vidé par les
     *  rejeux. Rend les listes, et le passage à blanc qui vise « Atelier » seul. */
    const scene = async () => {
      const temoin = await habite('Tess');
      const lu = await pas1();
      const atelier = await habite('Abel');
      const copie = await lireLesCerclesDeLaCopie(menage());
      await vider(temoin);
      await vider(atelier);
      const listes: ListesDeLaRestauration = { ...lu, ...copie };
      return { temoin, atelier, listes };
    };
    /** Les deux temps refusent ces listes, pour cette raison (et la vérification aussi, avec `aussiLaVerification`) ;
     *  rien n'est effacé. */
    const refusees = async (listes: unknown, motif: RegExp, aussiLaVerification = false) => {
      const l = listes as ListesDeLaRestauration;
      await assert.rejects(viserLesCerclesDisparus(menage(), l), motif, 'passage à blanc');
      await assert.rejects(effacerLesCerclesDisparus(menage(), { ...l, confirmes: l.enService as unknown as ListeDeCercles<'vises'> }, plusTard),
        motif, 'effacement');
      if (aussiLaVerification) await assert.rejects(verifierLaRestauration(menage(), l), motif, 'vérification');
    };

    before(async () => {
      base = await baseDeTest(mode);
      await contenuPublic(base);
    });
    after(async () => {
      await base?.fin();
    });

    test('sonde 1, la liste « en service » coupée d’un numéro (celui de « Témoin », vide et en service) : refusée, « Témoin » reste', async () => {
      const { temoin, listes } = await scene();
      const coupee = listes.enService.ids.filter((k) => k !== temoin);
      await refusees({ ...listes, enService: { ...listes.enService, ids: coupee } }, /annonce \d+ cercles et en contient \d+ : a-t-elle été coupée/, true);
      await refusees({ ...listes, enService: { ...listes.enService, ids: coupee, nombre: coupee.length } }, /ne correspond plus à son empreinte/, true);
      assert.equal(await existe(temoin), true);
      const p = await viserLesCerclesDisparus(menage(), listes);
      assert.equal(await effacerLesCerclesDisparus(menage(), { ...listes, confirmes: p.vises }, plusTard), 1, 'les bonnes listes passent');
      assert.equal(await existe(temoin), true);
    });

    test('sonde 2, deux listes échangées : chacune est refusée à la place de l’autre, rien n’est effacé', async () => {
      const { temoin, atelier, listes } = await scene();
      const { enService, habites, dejaVides } = listes;
      await refusees({ ...listes, enService: dejaVides, dejaVides: enService }, /la liste « en service » attendue, une liste « deja_vides » reçue : deux listes ont-elles été échangées/, true);
      await refusees({ ...listes, habites: dejaVides, dejaVides: habites }, /cercles habités de la copie attendue, une liste « deja_vides » reçue/, true);
      await refusees({ ...listes, enService: habites }, /une liste « habites » reçue/);
      const p = await viserLesCerclesDisparus(menage(), listes);
      await assert.rejects(effacerLesCerclesDisparus(menage(), { ...listes, confirmes: listes.habites as unknown as ListeDeCercles<'vises'> }, plusTard),
        /la liste confirmée attendue, une liste « habites » reçue/);
      assert.deepEqual([await existe(temoin), await existe(atelier)], [true, true]);
      assert.deepEqual(p.vises.ids, [atelier]);
    });

    test('sonde 3, des numéros recopiés de travers (espace, guillemets, accolades, sans tirets, majuscules) : refusés, rien n’est effacé', async () => {
      const { temoin, atelier, listes } = await scene();
      const k = listes.enService.ids[0] as string;
      for (const faux of [` ${k}`, `${k} `, `"${k}"`, `{${k}}`, k.replaceAll('-', ''), k.toUpperCase(), '']) {
        const ids = listes.enService.ids.map((x) => (x === k ? faux : x));
        await refusees({ ...listes, enService: { ...listes.enService, ids } }, /contient un numéro qui n’a pas la forme d’un identifiant/, true);
      }
      await refusees({ ...listes, enService: { ...listes.enService, ids: [...listes.enService.ids, k] } }, /contient deux fois le même numéro/);
      await refusees({ ...listes, enService: { ...listes.enService, en_plus: 1 } }, /n’a pas la forme d’une liste étiquetée/);
      await refusees({ ...listes, enService: listes.enService.ids }, /n’est pas une liste étiquetée/);
      assert.deepEqual([await existe(temoin), await existe(atelier)], [true, true]);
    });

    test('un journal coupé, retouché, échangé ou mal recopié : refusé par les deux rejeux, les deux temps et la vérification ; rien ne bouge (revue du sixième tour, remarques)', async () => {
      // Une ligne à chaque journal, restée en base comme après les rejeux : un départ, et un joueur effacé.
      const place = await habite('Jade');
      const depart = { membre: randomUUID(), joueur: randomUUID(), cercle: place, le: '2026-10-20' };
      const efface = { joueur: randomUUID(), le: '2026-10-20' };
      await base.admin.query('INSERT INTO depart (membre_id, joueur_id, cercle_id, parti_le) VALUES ($1, $2, $3, $4)',
        [depart.membre, depart.joueur, depart.cercle, depart.le]);
      await base.admin.query('INSERT INTO effacement (joueur_id, efface_le) VALUES ($1, $2)', [efface.joueur, efface.le]);
      const lu = await pas1();
      const atelier = await habite('Abel');
      const copie = await lireLesCerclesDeLaCopie(menage());
      await vider(atelier);
      const listes: ListesDeLaRestauration = { ...lu, ...copie };
      const { effacements, departs } = lu.journaux;
      assert.ok(effacements.lignes.some((l) => l.joueur === efface.joueur) && departs.lignes.some((l) => l.membre === depart.membre));
      const lignes = async () => [(await base.admin.query('SELECT 1 FROM depart')).rowCount, (await base.admin.query('SELECT 1 FROM effacement')).rowCount];
      const avant = await lignes();
      const sans = departs.lignes.filter((l) => l.membre !== depart.membre);
      const faux: [unknown, RegExp][] = [
        [{ ...departs, lignes: sans }, /le journal des départs annonce \d+ lignes et en contient \d+ : a-t-il été coupé/],
        [{ ...departs, lignes: sans, nombre: sans.length }, /le journal des départs ne correspond plus à son empreinte/],
        [{ ...departs, lignes: departs.lignes.map((l) => (l.membre === depart.membre ? { ...l, le: '2026-10-21' } : l)) }, /le journal des départs ne correspond plus à son empreinte/],
        [{ ...departs, lignes: [...departs.lignes, departs.lignes[0]], nombre: departs.nombre + 1 }, /le journal des départs contient deux fois la même ligne/],
        [effacements, /le journal des départs attendu, un journal « effacements » reçu : les deux journaux ont-ils été échangés/],
        [departs.lignes, /le journal des départs n’est pas un journal étiqueté/],
        [{ ...departs, en_plus: 1 }, /le journal des départs n’a pas la forme d’un journal étiqueté/],
      ];
      for (const mal of [{ ...depart, le: '20/10/2026' }, { ...depart, membre: depart.membre.toUpperCase() }, { ...depart, en_plus: 1 }, { membre: depart.membre }]) {
        faux.push([{ ...departs, lignes: departs.lignes.map((l) => (l.membre === depart.membre ? mal : l)) }, /le journal des départs contient une ligne qui n’a pas la forme attendue/]);
      }
      const jamais: AvantDepart = () => Promise.reject(new Error('jamais appelée'));
      const tous = { jeu: base.module('jeu'), menage: menage() };
      for (const [journal, motif] of faux) {
        await refusees({ ...listes, journaux: { effacements, departs: journal } }, motif, true);
        await assert.rejects(rejouerLesDeparts(tous, journal as typeof departs, plusTard, lu.enService, jamais), motif, 'rejeu des départs');
      }
      const coupe = { ...effacements, lignes: effacements.lignes.filter((l) => l.joueur !== efface.joueur) };
      await refusees({ ...listes, journaux: { effacements: coupe, departs } }, /le journal des effacements annonce \d+ lignes et en contient \d+ : a-t-il été coupé/, true);
      await assert.rejects(rejouerLesEffacements(menage(), coupe, plusTard, lu.enService), /le journal des effacements annonce/);
      await assert.rejects(rejouerLesEffacements(menage(), departs as unknown as typeof effacements, plusTard, lu.enService),
        /le journal des effacements attendu, un journal « departs » reçu/);
      await refusees({ ...listes, journaux: undefined }, /le journal des effacements n’est pas un journal étiqueté/, true);
      assert.deepEqual(await lignes(), avant, 'rien ne bouge');
      assert.equal(await existe(atelier), true);
      // Les vrais journaux passent.
      assert.deepEqual((await viserLesCerclesDisparus(menage(), listes)).vises.ids, [atelier]);
      assert.deepEqual(await rejouerLesEffacements(menage(), effacements, plusTard, lu.enService), [], 'déjà rejoué : sans effet');
      await base.admin.query('DELETE FROM depart WHERE membre_id = $1', [depart.membre]);
      await base.admin.query('DELETE FROM effacement WHERE joueur_id = $1', [efface.joueur]);
    });

    test('la liste « en service » coupée, retouchée, échangée ou mal recopiée : refusée par les deux rejeux, avant toute écriture ; rien ne bouge (revue du septième tour, constat 5)', async () => {
      // « Seule » : Rita, sa seule membre, effacée depuis la copie (sa ligne au journal des effacements). « Duo » : Rémi,
      // parti depuis (sa ligne au journal des départs). Les deux cercles sont en service. Coupée de « Seule », une liste
      // acceptée ferait partir « Seule » avec Rita (le constat 1 du sixième tour).
      const seule = await habite('Rita');
      const duo = await habite('Remi');
      const membre = async (cercle: string) => (await base.admin.query<{ j: string; m: string }>(
        'SELECT joueur_id AS j, id AS m FROM membre WHERE cercle_id = $1', [cercle])).rows[0] as { j: string; m: string };
      const rita = (await membre(seule)).j;
      const remi = await membre(duo);
      await base.admin.query('INSERT INTO effacement (joueur_id, efface_le) VALUES ($1, $2)', [rita, '2026-10-20']);
      await base.admin.query('INSERT INTO depart (membre_id, joueur_id, cercle_id, parti_le) VALUES ($1, $2, $3, $4)', [remi.m, remi.j, duo, '2026-10-20']);
      const lu = await pas1();
      const { effacements, departs } = lu.journaux;
      const S = lu.enService;
      assert.ok(S.ids.includes(seule) && S.ids.includes(duo));
      const copie = await lireLesCerclesDeLaCopie(menage());
      const sans = S.ids.filter((k) => k !== seule);
      const fausses: [unknown, RegExp][] = [
        [{ ...S, ids: sans }, /la liste « en service » annonce \d+ cercles et en contient \d+ : a-t-elle été coupée/],
        [{ ...S, ids: sans, nombre: sans.length }, /la liste « en service » ne correspond plus à son empreinte/],
        [{ ...S, lecture: new Date(Date.parse(S.lecture) + 1).toISOString() }, /la liste « en service » ne correspond plus à son empreinte/],
        [copie.habites, /la liste « en service » attendue, une liste « habites » reçue : deux listes ont-elles été échangées/],
        [{ ...S, ids: S.ids.map((k) => (k === seule ? k.toUpperCase() : k)) }, /la liste « en service » contient un numéro qui n’a pas la forme d’un identifiant/],
        [S.ids, /la liste « en service » n’est pas une liste étiquetée/],
      ];
      const etat = async () => [
        (await base.admin.query('SELECT 1 FROM effacement')).rowCount, (await base.admin.query('SELECT 1 FROM depart')).rowCount,
        (await base.admin.query('SELECT 1 FROM joueur WHERE id = $1', [rita])).rowCount, await existe(seule),
        (await base.admin.query('SELECT 1 FROM membre WHERE id = $1', [remi.m])).rowCount, await existe(duo),
      ];
      const avant = await etat();
      const jamais: AvantDepart = () => Promise.reject(new Error('jamais appelée'));
      const tous = { jeu: base.module('jeu'), menage: menage() };
      try {
        for (const [liste, motif] of fausses) {
          await assert.rejects(rejouerLesEffacements(menage(), effacements, plusTard, liste as typeof S), motif, 'rejeu des effacements');
          await assert.rejects(rejouerLesDeparts(tous, departs, plusTard, liste as typeof S, jamais), motif, 'rejeu des départs');
        }
        assert.deepEqual(await etat(), avant, 'rien ne bouge : Rita, « Seule », la place de Rémi, les deux journaux');
      } finally {
        // Les deux lignes inventées quittent les journaux : les tests suivants lisent les leurs.
        await base.admin.query('DELETE FROM effacement WHERE joueur_id = $1', [rita]);
        await base.admin.query('DELETE FROM depart WHERE membre_id = $1', [remi.m]);
      }
    });

    test('une liste « en service » vide est refusée sans « enServiceVide » ; « enServiceVide » est refusé avec une liste non vide ; une demande inconnue aussi', async () => {
      const { temoin, atelier, listes } = await scene();
      // Vidée à la main, son empreinte ne suit pas : une liste vide ne se fabrique pas en coupant la vraie.
      await refusees({ ...listes, enService: { ...listes.enService, ids: [], nombre: 0 } }, /ne correspond plus à son empreinte/);
      await refusees({ ...listes, expres: { enServiceVide: true } }, /« enServiceVide » est demandé, mais la liste « en service » n’est pas vide/);
      await refusees({ ...listes, expres: { enServiceVid: true } }, /demande expresse inconnue : « enServiceVid »/);
      await refusees({ ...listes, expres: { habitesHorsService: 'oui' } }, /la demande expresse « habitesHorsService » vaut true/);
      assert.deepEqual([await existe(temoin), await existe(atelier)], [true, true]);
    });

    test('la vraie liste vide d’une base perdue sans aucun cercle : refusée sans « enServiceVide », acceptée avec', async () => {
      // Une base à elle, sans cercle : la base perdue n'en avait aucun ; la copie en avait un, « Atelier », disparu depuis.
      const vierge = await baseDeTest(mode);
      try {
        await contenuPublic(vierge);
        const m = vierge.module('menage');
        const lu = await pas1(undefined, vierge);
        assert.deepEqual([lu.enService.nombre, lu.enService.ids], [0, []]);
        const atelier = (await creerCercle(vierge, await nouveauJoueur(vierge, 'Abel-G6-V', 'A'), 'Atelier G6 V')).id;
        const listes: ListesDeLaRestauration = { ...lu, ...(await lireLesCerclesDeLaCopie(m)) };
        await vierge.admin.query('DELETE FROM membre WHERE cercle_id = $1', [atelier]);
        await assert.rejects(viserLesCerclesDisparus(m, listes), /la liste « en service » est vide ; avant toute demande expresse \(« enServiceVide »\), lire le LISEZMOI de src\/base, pas 3 : elle ferait effacer les autres cercles vides absents de la liste/);
        const avec = { ...listes, expres: { enServiceVide: true } } as const;
        const p = await viserLesCerclesDisparus(m, avec);
        assert.deepEqual([p.vises.ids, p.nombres], [[atelier], { copie: 1, enService: 0, absentsDuService: 1, dejaPartis: 0, vises: 1 }]);
        assert.equal(await effacerLesCerclesDisparus(m, { ...avec, confirmes: p.vises }, plusTard), 1);
        assert.equal((await vierge.admin.query('SELECT 1 FROM cercle WHERE id = $1', [atelier])).rowCount, 0);
      } finally {
        await vierge.fin();
      }
    });

    test('seuls les cercles absents de la liste « en service » sont visés : « Témoin », vide, habité dans la copie, en service, reste', async () => {
      const { temoin, atelier, listes } = await scene();
      assert.ok(listes.habites.ids.includes(temoin) && listes.enService.ids.includes(temoin));
      const p = await viserLesCerclesDisparus(menage(), listes);
      assert.deepEqual(p.vises.ids, [atelier]);
      assert.equal(await effacerLesCerclesDisparus(menage(), { ...listes, confirmes: p.vises }, plusTard), 1);
      assert.deepEqual([await existe(temoin), await existe(atelier)], [true, false]);
    });

    test('le passage à blanc rend ses nombres ; le geste n’efface que la liste confirmée, telle quelle', async () => {
      const { atelier, listes } = await scene();
      const p = await viserLesCerclesDisparus(menage(), listes);
      const copie = listes.habites.nombre + listes.dejaVides.nombre;
      assert.deepEqual(p.nombres, { copie, enService: listes.enService.nombre, absentsDuService: 1, dejaPartis: 0, vises: 1 });
      assert.equal(copie, listes.enService.nombre + 1, 'la copie a un cercle de plus que la base perdue : « Atelier »');
      await assert.rejects(effacerLesCerclesDisparus(menage(), { ...listes, confirmes: { ...p.vises, ids: [] } }, plusTard), /a-t-elle été coupée/);
      // Une autre liste « en service », lue maintenant, mais datée d'avant les listes de la copie : « Atelier » y est.
      const relue = await lireLesCerclesEnService(menage(), new Date(Date.parse(listes.habites.lecture) - 1));
      const autre = (await viserLesCerclesDisparus(menage(), { ...listes, enService: relue })).vises;
      assert.deepEqual(autre.ids, []);
      await assert.rejects(effacerLesCerclesDisparus(menage(), { ...listes, confirmes: autre }, plusTard), /ne sont plus ceux du passage à blanc/);
      assert.equal(await existe(atelier), true);
      assert.equal(await effacerLesCerclesDisparus(menage(), { ...listes, confirmes: p.vises }, plusTard), 1);
      assert.equal(await existe(atelier), false);
    });

    test('la liste « en service » d’une opération précédente, reprise par erreur : refusée ; le cercle né depuis n’est pas effacé (revue du sixième tour, constat 3)', async () => {
      // Hier, une opération abandonnée avant le pas 5 a lu le pas 1. Depuis, « Neuf » est né, est entré dans la copie,
      // puis a été vidé par les rejeux d'aujourd'hui. Avec le fichier d'hier, « Neuf », absent de la liste, serait visé.
      await habite('Olga');
      const hier = await pas1(new Date(Date.now() - 24 * 3600_000));
      const neuf = await habite('Nina');
      const copie = await lireLesCerclesDeLaCopie(menage());
      await vider(neuf);
      await refusees({ ...hier, ...copie }, /la lecture du journal des effacements \(.+\) précède de plus de deux heures celle des listes de la copie \(.+\) : c’est sans doute celle d’une opération précédente ; si elle est bien de celle-ci, LISEZMOI de src\/base, pas 1, la branche « avec les journaux, sans la liste »/, true);
      await refusees({ ...hier, journaux: (await pas1(new Date(Date.parse(copie.habites.lecture) - 1))).journaux, ...copie },
        /la lecture de la liste « en service » \(.+\) précède de plus de deux heures/, true);
      assert.equal(await existe(neuf), true, '« Neuf » reste');
    });

    test('les deux listes de la copie, de deux lectures à une milliseconde l’une de l’autre : refusées par les deux temps et la vérification (revue du septième tour, remarques)', async () => {
      const temoin = await habite('Tess');
      const lu = await pas1();
      const atelier = await habite('Abel');
      const T = Date.now();
      const une = await lireLesCerclesDeLaCopie(menage(), new Date(T));
      const autre = await lireLesCerclesDeLaCopie(menage(), new Date(T + 1));
      assert.deepEqual([autre.habites.ids, autre.dejaVides.ids], [une.habites.ids, une.dejaVides.ids], 'les mêmes cercles, deux dates');
      await vider(temoin);
      await vider(atelier);
      const motif = /les deux listes de la copie n’ont pas la même date de lecture \(.+\) : elles viennent d’une seule lecture/;
      await refusees({ ...lu, habites: une.habites, dejaVides: autre.dejaVides }, motif, true);
      await refusees({ ...lu, habites: autre.habites, dejaVides: une.dejaVides }, motif, true);
      assert.deepEqual((await viserLesCerclesDisparus(menage(), { ...lu, ...une })).vises.ids, [atelier], 'd’une seule lecture, elles passent');
      assert.deepEqual([await existe(temoin), await existe(atelier)], [true, true]);
    });

    test('les dates des lectures : le pas 1 avant le pas 2, de deux heures au plus, à la milliseconde ; rendues par le passage à blanc ; une date retouchée ou illisible est refusée', async () => {
      const DEUX_HEURES = 2 * 3600_000;
      const T = Date.now() - 3 * DEUX_HEURES;
      const iso = (t: number) => new Date(t).toISOString();
      await habite('Hana');
      const lu = await pas1(new Date(T));
      const meme = await pas1(new Date(T + DEUX_HEURES)); // datée du même instant que les listes de la copie
      const atelier = await habite('Aya');
      const pile = await lireLesCerclesDeLaCopie(menage(), new Date(T + DEUX_HEURES));
      const trop = await lireLesCerclesDeLaCopie(menage(), new Date(T + DEUX_HEURES + 1));
      await vider(atelier);
      const p = await viserLesCerclesDisparus(menage(), { ...lu, ...pile });
      assert.deepEqual([p.vises.ids, p.lectures],
        [[atelier], { effacements: iso(T), departs: iso(T), enService: iso(T), choix: iso(T), liens: iso(T), habites: iso(T + DEUX_HEURES), dejaVides: iso(T + DEUX_HEURES) }]);
      assert.equal((await verifierLaRestauration(menage(), { ...lu, ...pile })).revenusVides.length, 1, 'deux heures pile : la vérification se fait');
      await refusees({ ...lu, ...trop }, new RegExp(`la lecture du journal des effacements \\(${iso(T)}\\) précède de plus de deux heures celle des listes de la copie \\(${iso(T + DEUX_HEURES + 1)}\\)`), true);
      // Lue après les listes de la copie, d'une milliseconde : la liste « en service », puis les journaux.
      const apres = await pas1(new Date(T + DEUX_HEURES + 1));
      await refusees({ ...lu, enService: apres.enService, ...pile },
        new RegExp(`la lecture de la liste « en service » \\(${iso(T + DEUX_HEURES + 1)}\\) suit celle des listes de la copie \\(${iso(T + DEUX_HEURES)}\\) : les lectures du pas 1 se font avant de restaurer`), true);
      await refusees({ ...lu, journaux: apres.journaux, ...pile }, /la lecture du journal des effacements \(.+\) suit celle des listes de la copie/, true);
      // Au même instant : accepté.
      assert.deepEqual((await viserLesCerclesDisparus(menage(), { ...meme, ...pile })).vises.ids, [atelier]);
      // La date retouchée à la main, ou illisible.
      await refusees({ ...lu, enService: { ...lu.enService, lecture: iso(T + 1) }, ...pile }, /la liste « en service » ne correspond plus à son empreinte/, true);
      await refusees({ ...lu, ...pile, habites: { ...pile.habites, lecture: iso(T + 1) } }, /la liste des cercles habités de la copie ne correspond plus à son empreinte/, true);
      await refusees({ ...lu, journaux: { ...lu.journaux, departs: { ...lu.journaux.departs, lecture: iso(T + 1) } }, ...pile },
        /le journal des départs ne correspond plus à son empreinte/, true);
      for (const illisible of ['2026-12-24', iso(T).replace('Z', '+00:00'), iso(T).replace('.', ','), '2026-02-30T10:00:00.000Z', 0]) {
        await refusees({ ...lu, enService: { ...lu.enService, lecture: illisible }, ...pile }, /la liste « en service » n’a pas une date de lecture lisible/);
        await refusees({ ...lu, journaux: { ...lu.journaux, effacements: { ...lu.journaux.effacements, lecture: illisible } }, ...pile },
          /le journal des effacements n’a pas une date de lecture lisible/);
      }
      assert.equal(await existe(atelier), true);
    });

    test('aucun cercle de la copie dans la liste « en service » : refusé sans « aucunCercleCommun » ; avec, accepté ; la demande sans objet est refusée (revue du sixième tour, constat 3)', async () => {
      const { atelier, listes } = await scene();
      await refusees({ ...listes, expres: { aucunCercleCommun: true } }, /« aucunCercleCommun » est demandé sans objet/, true);
      assert.equal(await existe(atelier), true);
      // Une base à elle : la base perdue n'a que « Neuf », que la copie n'a pas ; la copie n'a que « Vieux », effacé depuis.
      const b = await baseDeTest(mode);
      try {
        await contenuPublic(b);
        const m = b.module('menage');
        const neuf = (await creerCercle(b, await nouveauJoueur(b, 'Noe-G7', 'N'), 'Neuf G7')).id;
        const lu = await pas1(undefined, b);
        await b.admin.query('DELETE FROM membre WHERE cercle_id = $1', [neuf]);
        await b.admin.query('DELETE FROM cercle WHERE id = $1', [neuf]);
        const vieux = (await creerCercle(b, await nouveauJoueur(b, 'Vito-G7', 'V'), 'Vieux G7')).id;
        const sans: ListesDeLaRestauration = { ...lu, ...(await lireLesCerclesDeLaCopie(m)) };
        await b.admin.query('DELETE FROM membre WHERE cercle_id = $1', [vieux]);
        await assert.rejects(viserLesCerclesDisparus(m, sans),
          /aucun cercle de la copie n’est dans la liste « en service » : elle a sans doute été lue sur une autre base ; avant toute demande expresse \(« aucunCercleCommun »\)/);
        await assert.rejects(verifierLaRestauration(m, sans), /aucun cercle de la copie n’est dans la liste « en service »/);
        const avec = { ...sans, expres: { aucunCercleCommun: true } } as const;
        const p = await viserLesCerclesDisparus(m, avec);
        assert.deepEqual([p.vises.ids, p.nombres], [[vieux], { copie: 1, enService: 1, absentsDuService: 1, dejaPartis: 0, vises: 1 }]);
        assert.equal(await effacerLesCerclesDisparus(m, { ...avec, confirmes: p.vises }, plusTard), 1);
        await rejouerLesChoix({ jeu: b.module('jeu'), menage: m }, avec, plusTard); // la session de Vito, née dans la copie seule
        assert.equal((await verifierLaRestauration(m, avec)).ok, true);
      } finally {
        await b.fin();
      }
    });

    test('un cercle habité absent de la liste « en service » : refusé sans « habitesHorsService » ; avec, jamais visé ; la demande sans objet est refusée, aussi par la vérification, qui dit le cercle', async () => {
      const { atelier, listes: ordinaires } = await scene();
      await refusees({ ...ordinaires, expres: { habitesHorsService: true } }, /« habitesHorsService » est demandé sans objet/, true);
      // « Verger » naît dans la copie seule et garde son membre après les rejeux.
      const lu = await pas1();
      const verger = await habite('Vera');
      const copie = await lireLesCerclesDeLaCopie(menage());
      const listes: ListesDeLaRestauration = { ...lu, ...copie };
      await refusees(listes, new RegExp(`1 cercles habités sont absents de la liste « en service » \\(${verger}\\) : elle est sans doute fausse ; avant toute demande expresse \\(« habitesHorsService »\\)`));
      const p = await viserLesCerclesDisparus(menage(), { ...listes, expres: { habitesHorsService: true } });
      assert.deepEqual(p.vises.ids, [], '« Atelier » est en service ici ; « Verger » est habité');
      assert.deepEqual([await existe(verger), await existe(atelier)], [true, true]);
      // La vérification le dit, avec les numéros, et n'est en ordre qu'avec la demande (revue du sixième tour, constat 5).
      await rejouerLesChoix({ jeu: base.module('jeu'), menage: menage() }, { ...listes, expres: { habitesHorsService: true } }, plusTard); // la session de Vera
      const sans = await verifierLaRestauration(menage(), listes);
      assert.deepEqual([sans.ok, sans.habitesHorsService], [false, [verger]]);
      const avec = await verifierLaRestauration(menage(), { ...listes, expres: { habitesHorsService: true } });
      assert.deepEqual([avec.ok, avec.habitesHorsService], [true, [verger]]);
    });

    test('un cercle déjà vide dans la copie, absent de la liste « en service » : refusé sans « videsHorsService » ; avec, jamais visé', async () => {
      await habite('Tara'); // un cercle en service, au moins
      const lu = await pas1();
      const vide = await habite('Vic');
      await vider(vide);
      const atelier = await habite('Ada');
      const copie = await lireLesCerclesDeLaCopie(menage());
      assert.ok(copie.dejaVides.ids.includes(vide) && copie.habites.ids.includes(atelier));
      await vider(atelier);
      const listes: ListesDeLaRestauration = { ...lu, ...copie };
      await refusees(listes, new RegExp(`1 cercles déjà vides dans la copie sont absents de la liste « en service » \\(${vide}\\) : une liste est fausse, ou celles de la copie ont été lues après les rejeux ; avant toute demande expresse \\(« videsHorsService »\\)`));
      const avec = { ...listes, expres: { videsHorsService: true } } as const;
      const p = await viserLesCerclesDisparus(menage(), avec);
      assert.deepEqual(p.vises.ids, [atelier]);
      assert.equal(await effacerLesCerclesDisparus(menage(), { ...avec, confirmes: p.vises }, plusTard), 1);
      assert.deepEqual([await existe(vide), await existe(atelier)], [true, false], 'le cercle déjà vide reste');
      await rejouerLesChoix({ jeu: base.module('jeu'), menage: menage() }, avec, plusTard); // les sessions de Vic et d'Ada, nés dans la copie seule
      const v = await verifierLaRestauration(menage(), avec);
      assert.deepEqual([v.ok, v.revenusVides, v.videsDeLaCopieHorsService], [true, [], [vide]]);
      assert.equal((await verifierLaRestauration(menage(), listes)).ok, false, 'sans la demande, la vérification le dit');
    });

    test('« videsHorsService » : sans objet, refusée par les deux temps et la vérification ; l’interrupteur éteint, refusée même avec son cas (revue du sixième tour, constat 7)', async () => {
      const { atelier, listes } = await scene();
      await refusees({ ...listes, expres: { videsHorsService: true } }, /« videsHorsService » est demandé sans objet/, true);
      // Son cas : « Vide », déjà vide dans la copie, absent de la liste « en service ».
      const lu = await pas1();
      const vide = await habite('Vlad');
      await vider(vide);
      const copie = await lireLesCerclesDeLaCopie(menage());
      const avec: ListesDeLaRestauration = { ...lu, ...copie, expres: { videsHorsService: true } };
      assert.deepEqual((await viserLesCerclesDisparus(menage(), avec)).vises.ids, [], 'l’interrupteur allumé, elle passe ; « Vide » n’est pas visé');
      const avant = basculerLesCerclesVides(false);
      try {
        await refusees(avec, /« videsHorsService » est refusé : l’interrupteur des cercles vides est éteint/, true);
        await refusees({ ...avec, expres: undefined }, new RegExp(`1 cercles déjà vides dans la copie sont absents de la liste « en service » \\(${vide}\\) : .+ ; l’interrupteur des cercles vides éteint, aucune demande expresse ne le permet`));
      } finally {
        basculerLesCerclesVides(avant);
      }
      assert.deepEqual([await existe(atelier), await existe(vide)], [true, true]);
    });

    test('les listes de la copie lues après les rejeux : l’effacement refuse, et la vérification le dit (revue du cinquième tour, constat 3)', async () => {
      await habite('Ivo'); // un cercle en service, au moins
      const lu = await pas1();
      const atelier = await habite('Ilse');
      await vider(atelier);
      // Lues trop tard : « Atelier », vidé par les rejeux, passe pour déjà vide dans la copie.
      const tard = await lireLesCerclesDeLaCopie(menage());
      const listes: ListesDeLaRestauration = { ...lu, ...tard };
      await refusees(listes, /ou celles de la copie ont été lues après les rejeux/);
      const v = await verifierLaRestauration(menage(), listes);
      assert.deepEqual([v.ok, v.revenusVides, v.videsDeLaCopieHorsService], [false, [], [atelier]]);
      assert.equal(await existe(atelier), true);
    });

    test('deux listes de la copie prises à deux lectures, qui se recoupent : refusées par les deux temps et par la vérification, même datées pareil', async () => {
      await habite('Hugo'); // un cercle en service, au moins
      const lu = await pas1();
      const atelier = await habite('Alix');
      // La même date aux deux lectures : la garde des dates ne les distingue pas ; celle du recoupement, si.
      const T = new Date();
      const avant = await lireLesCerclesDeLaCopie(menage(), T);
      await vider(atelier);
      const apres = await lireLesCerclesDeLaCopie(menage(), T);
      assert.ok(avant.habites.ids.includes(atelier) && apres.dejaVides.ids.includes(atelier));
      await refusees({ ...lu, habites: avant.habites, dejaVides: apres.dejaVides },
        /un cercle est à la fois habité et déjà vide : les deux listes de la copie ne viennent pas de la même lecture/, true);
      assert.equal(await existe(atelier), true);
    });

    test('des rejeux pas faits en entier : refusé ; un cercle de la base absent des deux listes de la copie : refusé', async () => {
      // La base perdue, en trois états, chacun avec son pas 1 : Paul a quitté son cercle ; Paul a tout effacé ; Éli,
      // effacé, a sa ligne au journal. La copie, lue ensuite, a encore Paul et sa place.
      const place = await habite('Paul');
      const membre = (await base.admin.query<{ id: string; joueur_id: string }>('SELECT id, joueur_id FROM membre WHERE cercle_id = $1', [place])).rows[0];
      assert.ok(membre);
      const ajouterLeDepart = () => base.admin.query('INSERT INTO depart (membre_id, joueur_id, cercle_id, parti_le) VALUES ($1, $2, $3, $4)',
        [membre.id, membre.joueur_id, place, '2026-10-20']);
      const ajouterLEffacement = () => base.admin.query('INSERT INTO effacement (joueur_id, efface_le) VALUES ($1, $2)', [membre.joueur_id, '2026-10-20']);
      const retirerLesLignes = async () => {
        await base.admin.query('DELETE FROM depart WHERE membre_id = $1', [membre.id]);
        await base.admin.query('DELETE FROM effacement WHERE joueur_id = $1', [membre.joueur_id]);
      };
      await ajouterLeDepart();
      const parti = await pas1();
      await retirerLesLignes();
      await ajouterLEffacement();
      const efface = await pas1();
      await retirerLesLignes();
      const eli = randomUUID();
      await base.admin.query('INSERT INTO effacement (joueur_id, efface_le) VALUES ($1, $2)', [eli, '2026-10-20']);
      const eliEfface = await pas1();
      const atelier = await habite('Abel');
      const copie = await lireLesCerclesDeLaCopie(menage());
      await vider(atelier);
      // Le journal dit Paul parti, mais sa place est encore là : le rejeu des départs n'est pas fait. Le journal dit
      // Paul effacé, mais il est encore là : le rejeu des effacements n'est pas fait.
      await refusees({ ...parti, ...copie }, /les rejeux ne sont pas faits en entier \(0 joueurs à effacer, 1 départs à refaire\)/);
      await refusees({ ...efface, ...copie }, /\(1 joueurs à effacer, 0 départs à refaire\)/);
      // Les deux lignes revenues aux journaux, mais Paul et sa place encore là : les rejeux ne sont pas faits pour autant.
      await ajouterLeDepart();
      await ajouterLEffacement();
      await refusees({ ...parti, ...copie }, /les rejeux ne sont pas faits en entier \(0 joueurs à effacer, 1 départs à refaire\)/);
      await refusees({ ...efface, ...copie }, /\(1 joueurs à effacer, 0 départs à refaire\)/);
      const verifie = await verifierLaRestauration(menage(), { ...parti, ...copie });
      assert.deepEqual([verifie.ok, verifie.departsPasFaits, verifie.effacesPasEnOrdre], [false, 1, 0]);
      const verifieE = await verifierLaRestauration(menage(), { ...efface, ...copie });
      assert.deepEqual([verifieE.ok, verifieE.departsPasFaits, verifieE.effacesPasEnOrdre], [false, 0, 1]);
      await retirerLesLignes();
      // Éli effacé, sa ligne au journal, mais une ligne de lui restée ailleurs : la vérification le dit.
      await base.admin.query('INSERT INTO depart (membre_id, joueur_id, cercle_id, parti_le) VALUES ($1, $2, $3, $4)',
        [randomUUID(), eli, place, '2026-10-20']);
      const reste = await verifierLaRestauration(menage(), { ...eliEfface, ...copie });
      assert.deepEqual([reste.ok, reste.departsPasFaits, reste.effacesPasEnOrdre], [false, 0, 1]);
      await base.admin.query('DELETE FROM depart WHERE joueur_id = $1', [eli]);
      await base.admin.query('DELETE FROM effacement WHERE joueur_id = $1', [eli]);
      // Un cercle né après la lecture des listes de la copie : il n'est dans aucune.
      await habite('Remi');
      await refusees({ ...parti, ...copie }, /1 cercles de la base ne sont dans aucune des deux listes de la copie : elles ont été lues sur une autre base/, true);
      assert.equal(await existe(atelier), true);
    });

    test('restaurer sans la liste « en service » (LISEZMOI, pas 1, ce qui reste possible) : avec la liste de la copie elle-même, les deux rejeux ne laissent partir aucun cercle ; la vérification des rejeux dit ce qui reste à faire, puis que tout est fait', async () => {
      // La base perdue : Zia, seule dans « Seul », avait tout effacé ; sa ligne est au journal des effacements. Yan avait
      // quitté « Paire », où Yves reste ; sa ligne est au journal des départs. Les deux journaux sont lus au pas 1 ; la
      // liste « en service » n'a pas pu être lue. La copie, restaurée, a encore Zia dans « Seul », et Yan dans « Paire ».
      const seul = await habite('Zia');
      const zia = (await base.admin.query<{ joueur_id: string }>('SELECT joueur_id FROM membre WHERE cercle_id = $1', [seul])).rows[0]?.joueur_id as string;
      n += 1;
      const yves = await nouveauJoueur(base, `Yves-G8-${n}`, 'Y');
      const yan = await nouveauJoueur(base, `Yan-G8-${n}`, 'X');
      const paire = await creerCercle(base, yves, `Paire G8 ${n}`);
      const place = await entrer(base, paire, await inviter(base, paire, yves), yan);
      await base.admin.query('INSERT INTO effacement (joueur_id, efface_le) VALUES ($1, $2)', [zia, '2026-10-20']);
      await base.admin.query('INSERT INTO depart (membre_id, joueur_id, cercle_id, parti_le) VALUES ($1, $2, $3, $4)', [place, yan.id, paire.id, '2026-10-20']);
      const { journaux } = await pas1();
      await base.admin.query('DELETE FROM effacement WHERE joueur_id = $1', [zia]);
      await base.admin.query('DELETE FROM depart WHERE membre_id = $1', [place]);
      const deLaCopie = await lireLesCerclesEnService(menage());
      assert.ok(deLaCopie.ids.includes(seul) && deLaCopie.ids.includes(paire.id));
      assert.deepEqual(await verifierLesRejeux(menage(), journaux), { ok: false, effacesPasEnOrdre: 1, departsPasFaits: 1 }, 'avant les rejeux');
      assert.deepEqual(await rejouerLesEffacements(menage(), journaux.effacements, plusTard, deLaCopie), [zia]);
      assert.deepEqual(await verifierLesRejeux(menage(), journaux), { ok: false, effacesPasEnOrdre: 0, departsPasFaits: 1 }, 'le départ de Yan reste à refaire');
      const sansDeviner: AvantDepart = async () => {}; // aucune manche dans cette base
      assert.deepEqual(await rejouerLesDeparts({ jeu: base.module('jeu'), menage: menage() }, journaux.departs, plusTard, deLaCopie, sansDeviner),
        { refaits: 1, cerclesEffaces: 0 });
      assert.deepEqual(await verifierLesRejeux(menage(), journaux), { ok: true, effacesPasEnOrdre: 0, departsPasFaits: 0 });
      assert.deepEqual([await existe(seul), (await base.admin.query('SELECT 1 FROM membre WHERE cercle_id = $1', [seul])).rowCount], [true, 0],
        '« Seul » revient, vide, et reste');
      assert.deepEqual(await restesDuJoueur(menage(), zia), []);
      // Un journal faux est refusé, comme partout ; et sous un autre module que le ménage, une erreur.
      await assert.rejects(verifierLesRejeux(menage(), { ...journaux, departs: { ...journaux.departs, lignes: [] } }), /le journal des départs annonce 1 lignes et en contient 0/);
      await assert.rejects(verifierLesRejeux(base.module('jeu'), journaux), /sous le module du ménage/);
    });

    test('« verifierLesRejeux » et un journal des effacements coupé : refusé ; accepté, il rendrait « ok » avec Zélie revenue (revue du huitième tour, constat 6)', async () => {
      // Zélie a tout effacé depuis la copie ; sa ligne est au journal. La copie l'a encore. Sans sa ligne, le journal
      // coupé ne dit plus rien d'elle, et la seule vérification de cette branche ne la verrait pas.
      const cercle = await habite('Zelie');
      const zelie = (await base.admin.query<{ joueur_id: string }>('SELECT joueur_id FROM membre WHERE cercle_id = $1', [cercle])).rows[0]?.joueur_id as string;
      await base.admin.query('INSERT INTO effacement (joueur_id, efface_le) VALUES ($1, $2)', [zelie, '2026-10-20']);
      try {
        const { journaux } = await pas1();
        await base.admin.query('DELETE FROM effacement WHERE joueur_id = $1', [zelie]);
        const E = journaux.effacements;
        const sans = E.lignes.filter((l) => l.joueur !== zelie);
        assert.equal(sans.length, E.lignes.length - 1);
        await assert.rejects(verifierLesRejeux(menage(), { ...journaux, effacements: { ...E, lignes: sans } }),
          /le journal des effacements annonce \d+ lignes et en contient \d+ : a-t-il été coupé/);
        await assert.rejects(verifierLesRejeux(menage(), { ...journaux, effacements: { ...E, lignes: sans, nombre: sans.length } }),
          /le journal des effacements ne correspond plus à son empreinte/);
        assert.deepEqual(await verifierLesRejeux(menage(), journaux), { ok: false, effacesPasEnOrdre: 1, departsPasFaits: 0 }, 'le vrai journal la voit');
      } finally {
        await base.admin.query('DELETE FROM effacement WHERE joueur_id = $1', [zelie]);
      }
    });

    test('« verifierLesRejeux » et un joueur effacé dont une ligne reste (« restesDuJoueur ») : « ok » faux (revue du huitième tour, constat 6)', async () => {
      // Ugo, effacé : sa ligne au journal, plus de joueur ; mais une ligne de lui restée au journal des départs.
      const ugo = randomUUID();
      const cercle = await habite('Ugo');
      await base.admin.query('INSERT INTO effacement (joueur_id, efface_le) VALUES ($1, $2)', [ugo, '2026-10-20']);
      try {
        const { journaux } = await pas1();
        assert.deepEqual(await verifierLesRejeux(menage(), journaux), { ok: true, effacesPasEnOrdre: 0, departsPasFaits: 0 }, 'sans reste, en ordre');
        await base.admin.query('INSERT INTO depart (membre_id, joueur_id, cercle_id, parti_le) VALUES ($1, $2, $3, $4)', [randomUUID(), ugo, cercle, '2026-10-20']);
        assert.deepEqual(await restesDuJoueur(menage(), ugo), ['depart']);
        assert.deepEqual(await verifierLesRejeux(menage(), journaux), { ok: false, effacesPasEnOrdre: 1, departsPasFaits: 0 });
      } finally {
        await base.admin.query('DELETE FROM depart WHERE joueur_id = $1', [ugo]);
        await base.admin.query('DELETE FROM effacement WHERE joueur_id = $1', [ugo]);
      }
    });

    test('le rejeu des départs refuse une liste « en service » fausse avant d’écrire au journal : les lignes du journal, absentes de la base restaurée, n’y sont toujours pas (revue du huitième tour, constat 6)', async () => {
      // Romy a quitté « Duo » depuis la copie : sa ligne est au journal des départs lu au pas 1, et pas dans la copie.
      const duo = await habite('Romy');
      const romy = (await base.admin.query<{ joueur_id: string; id: string }>('SELECT joueur_id, id FROM membre WHERE cercle_id = $1', [duo])).rows[0];
      assert.ok(romy);
      await base.admin.query('INSERT INTO depart (membre_id, joueur_id, cercle_id, parti_le) VALUES ($1, $2, $3, $4)', [romy.id, romy.joueur_id, duo, '2026-10-20']);
      try {
        const lu = await pas1();
        await base.admin.query('DELETE FROM depart WHERE membre_id = $1', [romy.id]);
        const S = lu.enService;
        const jamais: AvantDepart = () => Promise.reject(new Error('jamais appelée'));
        await assert.rejects(rejouerLesDeparts({ jeu: base.module('jeu'), menage: menage() }, lu.journaux.departs, plusTard,
          { ...S, ids: S.ids.filter((k) => k !== duo) }, jamais), /la liste « en service » annonce \d+ cercles et en contient \d+/);
        assert.deepEqual([(await base.admin.query('SELECT 1 FROM depart WHERE membre_id = $1', [romy.id])).rowCount,
          (await base.admin.query('SELECT 1 FROM membre WHERE id = $1', [romy.id])).rowCount], [0, 1], 'rien d’écrit au journal, la place est là');
      } finally {
        await base.admin.query('DELETE FROM depart WHERE membre_id = $1', [romy.id]);
      }
    });

    test('le contrôle des listes avant tout rejeu (LISEZMOI, fin du pas 2 ; revue du huitième tour, constat 3) : de bonnes listes, il ne refuse pas, rend « ok » faux et ne change rien ; un pas 1 de plus de deux heures, il refuse avant tout rejeu ; vu trop tard, les rejeux faits avec la vraie liste restent bons, et « verifierLesRejeux » les vérifie', async () => {
      // La base perdue : Zoé, seule dans « Seul », a tout effacé ; Yann a quitté « Paire », où Yvon reste. La copie les a
      // encore. Le pas 1 se lit deux fois, à la même heure : daté juste, et daté de plus de deux heures avant.
      const seul = await habite('Zoe');
      const zoe = (await base.admin.query<{ joueur_id: string }>('SELECT joueur_id FROM membre WHERE cercle_id = $1', [seul])).rows[0]?.joueur_id as string;
      n += 1;
      const yvon = await nouveauJoueur(base, `Yvon-G9-${n}`, 'Y');
      const yann = await nouveauJoueur(base, `Yann-G9-${n}`, 'X');
      const paire = await creerCercle(base, yvon, `Paire G9 ${n}`);
      const place = await entrer(base, paire, await inviter(base, paire, yvon), yann);
      await base.admin.query('INSERT INTO effacement (joueur_id, efface_le) VALUES ($1, $2)', [zoe, '2026-10-20']);
      await base.admin.query('INSERT INTO depart (membre_id, joueur_id, cercle_id, parti_le) VALUES ($1, $2, $3, $4)', [place, yann.id, paire.id, '2026-10-20']);
      const lu = await pas1();
      const vieux = await pas1(new Date(Date.now() - 2 * 3_600_000 - 1000));
      await base.admin.query('DELETE FROM effacement WHERE joueur_id = $1', [zoe]);
      await base.admin.query('DELETE FROM depart WHERE membre_id = $1', [place]);
      const copie = await lireLesCerclesDeLaCopie(menage());
      const etat = async () => [(await base.admin.query('SELECT 1 FROM joueur WHERE id = $1', [zoe])).rowCount,
        (await base.admin.query('SELECT 1 FROM membre WHERE id = $1', [place])).rowCount,
        (await base.admin.query('SELECT 1 FROM effacement WHERE joueur_id = $1', [zoe])).rowCount];
      // De bonnes listes : il ne refuse pas ; ce qu'il compte dit les deux rejeux à faire ; rien ne change.
      const avant = await verifierLaRestauration(menage(), { ...lu, ...copie });
      assert.deepEqual([avant.ok, avant.effacesPasEnOrdre, avant.departsPasFaits], [false, 1, 1]);
      assert.deepEqual(await etat(), [1, 1, 0], 'rien ne change');
      // Un pas 1 de plus de deux heures : il refuse, avant tout rejeu, et rien ne change.
      await assert.rejects(verifierLaRestauration(menage(), { ...vieux, ...copie }), /précède de plus de deux heures/);
      assert.deepEqual(await etat(), [1, 1, 0]);
      // Vu trop tard : les deux rejeux faits avec la vraie liste (ils ne contrôlent aucune date), puis le passage à blanc
      // refuse. Les rejeux restent bons : « verifierLesRejeux » rend « ok ».
      try {
        assert.deepEqual(await rejouerLesEffacements(menage(), vieux.journaux.effacements, plusTard, vieux.enService), [zoe]);
        assert.deepEqual(await rejouerLesDeparts({ jeu: base.module('jeu'), menage: menage() }, vieux.journaux.departs, plusTard, vieux.enService,
          async () => {}), { refaits: 1, cerclesEffaces: 0 });
        await assert.rejects(viserLesCerclesDisparus(menage(), { ...vieux, ...copie }), /précède de plus de deux heures/);
        assert.deepEqual(await verifierLesRejeux(menage(), vieux.journaux), { ok: true, effacesPasEnOrdre: 0, departsPasFaits: 0 });
        assert.deepEqual([await existe(seul), await existe(paire.id)], [true, true], 'les deux cercles, en service, restent');
      } finally {
        await base.admin.query('DELETE FROM depart WHERE membre_id = $1', [place]);
        await base.admin.query('DELETE FROM effacement WHERE joueur_id = $1', [zoe]);
      }
    });

    test('sous un autre module que le ménage, les lectures, les deux temps et la vérification lèvent une erreur ; rien n’est effacé', async () => {
      const { atelier, listes } = await scene();
      const p = await viserLesCerclesDisparus(menage(), listes);
      for (const module of ['proprietaire', 'jeu', 'comptes', 'envoi', 'mesures'] as const) {
        const m = base.module(module);
        await assert.rejects(lireLesCerclesEnService(m), /sous le module du ménage/, module);
        await assert.rejects(lireLesCerclesDeLaCopie(m), /sous le module du ménage/, module);
        await assert.rejects(viserLesCerclesDisparus(m, listes), /sous le module du ménage/, module);
        await assert.rejects(effacerLesCerclesDisparus(m, { ...listes, confirmes: p.vises }, plusTard), /sous le module du ménage/, module);
        await assert.rejects(verifierLaRestauration(m, listes), /sous le module du ménage/, module);
      }
      assert.equal(await existe(atelier), true);
    });
  });
}

// ------------------------------------------------------------------------------------------------------------------
// La migration des départs sur une base amenée juste avant elle, avec des joueurs inventés. Elle ajoute une table : un
// ancien serveur qui redémarre pendant que le nouveau tourne lui retire ses droits sur elle (DECISIONS-TECHNIQUES.md,
// 6.4 : « l'ancien code ne doit jamais démarrer après le nouveau ») ; le nouveau, redémarré, les rétablit.

/** La place de la migration des départs : trouvée par son nom, jamais par son numéro. */
const DEPARTS = lireMigrations().findIndex((x) => x.nom.endsWith('-departs.sql'));

for (const mode of ['roles', 'repli'] as ModeRoles[]) {
  describe(`La migration des départs sur une base amenée juste avant elle, avec des joueurs inventés, mode « ${mode} »`, () => {
    let base: BaseDeTest;
    let s: ServeurDeTest | undefined;
    before(async () => { base = await baseAmeneeA(mode, DEPARTS); });
    after(async () => {
      await s?.fin();
      await base?.fin();
    });

    test('jouée sur la base d’avant, elle ne change rien de ce qui existe ; un départ écrit sa ligne ; après un ancien serveur, le nouveau redémarré rétablit ses droits', async () => {
      assert.ok(DEPARTS > QUITTER, 'après la migration de « Quitter »');
      assert.equal(lireMigrations().filter((x) => x.nom.endsWith('-departs.sql')).length, 1);
      await contenuPublic(base);
      const instant = A_PARIS(JOURS.mardi, 10);
      const inventes = await inventerJoueurs({ jeu: base.module('jeu'), comptes: base.module('comptes') },
        { reponses: CLE_REPONSES_TEST, identites: CLE_IDENTITES_TEST },
        { graine: 'lot7-migration-departs-essai', joueurs: 4, cercle: 'Famille-L7D', jusqua: JOURS.mardi, instant });
      const [thomas, autre] = inventes.joueurs as readonly { readonly id: string }[];
      const connues = (await tablesDe(base.admin)).filter((t) => t !== 'migration');
      assert.ok(!connues.includes('depart'));
      const avant = await toutLeContenu(base, connues);
      await installerBase(base.urlProprietaire, mode, { schema: base.schema });
      assert.equal(await toutLeContenu(base, connues), avant);
      assert.equal((await base.admin.query('SELECT 1 FROM depart')).rowCount, 0);

      s = await serveurDeTest(base, instant, CLES);
      const jetonDe = (j: { readonly id: string }) => enTransaction(base.module('comptes'), {}, (c) =>
        ouvrirSession(c, (s as ServeurDeTest).config.secretSession as Buffer, j.id, new Date('2027-04-01T00:00:00Z')));
      const quitter = async (j: { readonly id: string }) =>
        (s as ServeurDeTest).demande('POST', '/api/cercle/quitter', { jeton: await jetonDe(j), corps: { cercle: inventes.cercle, confirmation: 'quitter' } });
      assert.deepEqual((await quitter(thomas as { id: string })).json.donnees, { quitte: true });
      assert.equal((await base.admin.query('SELECT 1 FROM depart WHERE joueur_id = $1', [thomas?.id])).rowCount, 1);

      // Un ancien serveur redémarre pendant que le nouveau tourne : il ne connaît pas le journal.
      assert.equal(await demarrerUnServeurQuiConnait(base.urlProprietaire, mode, base.schema, DEPARTS), 0);
      if (mode === 'roles') {
        const r = await quitter(autre as { id: string });
        assert.equal(r.statut, 500, 'sans son droit sur le journal, le départ échoue, en entier');
        assert.equal((await base.admin.query('SELECT 1 FROM membre WHERE joueur_id = $1', [autre?.id])).rowCount, 1, 'rien n’a bougé');
        await installerBase(base.urlProprietaire, mode, { schema: base.schema }); // le nouveau redémarre
      }
      assert.deepEqual((await quitter(autre as { id: string })).json.donnees, { quitte: true });
      assert.equal((await base.admin.query('SELECT 1 FROM depart WHERE joueur_id = $1', [autre?.id])).rowCount, 1);
    });
  });
}

// Une copie plus vieille que la migration des départs (revue de code du lot 7, sixième tour, constat 2). Le serveur joue
// les migrations à son démarrage ; serveurs arrêtés pendant toute la restauration, personne ne le fait. Sans le pas qui
// les joue, avec le code en service (`npm run migrer`, c'est-à-dire `installerBase`), les deux rejeux échouent, en entier.

for (const mode of ['roles', 'repli'] as ModeRoles[]) {
  describe(`Une copie d’avant la migration des départs : les migrations jouées, serveurs arrêtés, avant les rejeux (revue du sixième tour, constat 2), mode « ${mode} »`, () => {
    let base: BaseDeTest;
    let s: ServeurDeTest | undefined;
    let dossier = '';
    const plusTard = A_PARIS('2026-10-22', 10);
    before(async () => {
      base = await baseAmeneeA(mode, DEPARTS);
      dossier = mkdtempSync(join(tmpdir(), 'elenchos-lot7-ancienne-'));
    });
    after(async () => {
      await s?.fin();
      await base?.fin();
      if (dossier !== '') rmSync(dossier, { recursive: true, force: true });
    });

    test('la copie d’avant, restaurée : ses listes se lisent ; les rejeux échouent sans rien changer (42P01) ; les migrations jouées, ils passent, et la vérification est en ordre', async () => {
      const copie = join(dossier, 'copie.dump');
      const menage = base.module('menage');
      await contenuPublic(base);
      const J = {} as Record<'Max' | 'Lea' | 'Tim', Joueur>;
      for (const [nom, rond] of [['Max', 'M'], ['Lea', 'L'], ['Tim', 'T']] as const) J[nom] = await nouveauJoueur(base, `${nom}-M7`, rond);
      const k = await creerCercle(base, J.Max, 'Cercle M7');
      for (const nom of ['Lea', 'Tim'] as const) await entrer(base, k, await inviter(base, k, J.Max), J[nom]);
      // La copie, prise avant la mise en ligne de la migration ; puis la mise en ligne : le nouveau code la joue.
      execFileSync('pg_dump', ['--dbname', base.url, '--schema', base.schema, '--format', 'custom', '--file', copie]);
      await installerBase(base.urlProprietaire, mode, { schema: base.schema });
      s = await serveurDeTest(base, new Date(MARDI_MIDI), CLES);
      const jeton = (j: Joueur) => enTransaction(base.module('comptes'), {}, (c) =>
        ouvrirSession(c, (s as ServeurDeTest).config.secretSession as Buffer, j.id, new Date('2027-04-01T00:00:00Z')));
      const q = await s.demande('POST', '/api/cercle/quitter', { jeton: await jeton(J.Tim), corps: { cercle: k.id, confirmation: 'quitter' } });
      assert.deepEqual(q.json.donnees, { quitte: true }, q.texte);
      const e = await s.demande('POST', '/api/tout-effacer', { jeton: await jeton(J.Lea), corps: { confirmation: 'tout-effacer', apple: null } });
      assert.equal(e.json.donnees?.efface, true, e.texte);
      // Pas 0 : les serveurs arrêtés. Pas 1 : les journaux, et la liste « en service ».
      const config = s.config;
      await s.fin();
      s = undefined;
      const lus = await lireLesJournaux(base.module('proprietaire'));
      const enService = await lireLesCerclesEnService(menage);
      const choix = await lireLesChoix(menage);
      const liens = await lireLesLiens(menage);
      assert.deepEqual([lus.effacements.nombre, lus.departs.nombre], [1, 1]);
      // Pas 2 : la copie d'avant la migration ; ses listes se lisent.
      await base.admin.query(`DROP SCHEMA ${base.schema} CASCADE`);
      execFileSync('pg_restore', ['--dbname', base.url, '--exit-on-error', copie]);
      assert.equal((await base.admin.query<{ t: string | null }>("SELECT to_regclass('depart')::text AS t")).rows[0]?.t, null, 'la copie n’a pas le journal des départs');
      const listes: ListesDeLaRestauration = { journaux: lus, enService, choix, liens, ...(await lireLesCerclesDeLaCopie(menage)) };
      assert.deepEqual(listes.habites.ids, [k.id]);
      // Sans le pas des migrations, les deux rejeux échouent, en entier : rien ne bouge.
      const pools = { jeu: base.module('jeu'), comptes: base.module('comptes'), envoi: base.module('envoi') };
      const { avantDepart } = creerDeviner({
        pools, config, verificateur: null, journal: creerJournal(() => {}), gardeDesBadges: null, estCoupe: () => false,
      });
      const tous = { jeu: base.module('jeu'), menage };
      await assert.rejects(rejouerLesEffacements(menage, lus.effacements, plusTard, enService), { code: '42P01' });
      await assert.rejects(rejouerLesDeparts(tous, lus.departs, plusTard, enService, avantDepart), { code: '42P01' });
      const places = async () => (await base.admin.query<{ j: string }>('SELECT joueur_id AS j FROM membre WHERE cercle_id = $1 ORDER BY 1', [k.id])).rows.map((l) => l.j);
      assert.deepEqual(await places(), [J.Max.id, J.Lea.id, J.Tim.id].sort(), 'rien n’a bougé');
      assert.equal((await base.admin.query('SELECT 1 FROM effacement')).rowCount, 0);
      // Le pas : les migrations et les droits, avec le code en service (ce que fait `npm run migrer`).
      await installerBase(base.urlProprietaire, mode, { schema: base.schema });
      assert.deepEqual(await rejouerLesEffacements(menage, lus.effacements, plusTard, enService), [J.Lea.id]);
      assert.deepEqual(await rejouerLesDeparts(tous, lus.departs, plusTard, enService, avantDepart), { refaits: 1, cerclesEffaces: 0 });
      assert.deepEqual(await places(), [J.Max.id]);
      assert.deepEqual(await verifierLaRestauration(menage, listes),
        { ok: true, effacesPasEnOrdre: 0, departsPasFaits: 0, revenusVides: [], videsDeLaCopieHorsService: [], habitesHorsService: [], effacesEnService: [], sessionsHorsChoix: 0, abonnementsHorsChoix: 0, refusPasRetablis: 0, carteEnService: true, liensRouverts: 0, scoresDejaLus: 0 });
    });
  });
}

// Une copie restaurée sans ses droits (revue de code du lot 7, septième tour, constat 3). Les outils de restauration
// des hébergeurs omettent souvent les droits (`pg_restore --no-acl`). En mode « roles », le module du ménage ne lit
// alors pas les listes de la copie ; le pas des migrations redonne les droits, sans rien changer aux cercles ni aux
// places : on le joue d'abord, puis on lit, toujours avant tout rejeu. En mode « repli », les droits ne servent pas.

for (const mode of ['roles', 'repli'] as ModeRoles[]) {
  describe(`Une copie restaurée sans ses droits : le pas des migrations d’abord, puis les listes, avant tout rejeu (revue du septième tour, constat 3), mode « ${mode} »`, () => {
    let base: BaseDeTest;
    let dossier = '';
    before(async () => {
      base = await baseDeTest(mode);
      await contenuPublic(base);
      dossier = mkdtempSync(join(tmpdir(), 'elenchos-lot7-sans-droits-'));
    });
    after(async () => {
      await base?.fin();
      if (dossier !== '') rmSync(dossier, { recursive: true, force: true });
    });

    test(mode === 'roles'
      ? 'restaurée sans ses droits : la lecture des listes de la copie échoue ; le pas des migrations joué, elle passe, et rend les mêmes listes'
      : 'restaurée sans ses droits : les listes de la copie se lisent, avant et après le pas des migrations', async () => {
      const copie = join(dossier, 'copie.dump');
      const menage = base.module('menage');
      const J = {} as Record<'Lou' | 'Max' | 'Ned', Joueur>;
      for (const [nom, rond] of [['Lou', 'L'], ['Max', 'M'], ['Ned', 'N']] as const) J[nom] = await nouveauJoueur(base, `${nom}-D8`, rond);
      const habite = await creerCercle(base, J.Lou, 'Habité D8');
      await entrer(base, habite, await inviter(base, habite, J.Lou), J.Max);
      const vide = (await creerCercle(base, J.Ned, 'Vide D8')).id;
      await base.admin.query('DELETE FROM membre WHERE cercle_id = $1', [vide]);
      const attendues = await lireLesCerclesDeLaCopie(menage);
      execFileSync('pg_dump', ['--dbname', base.url, '--schema', base.schema, '--format', 'custom', '--file', copie]);
      await base.admin.query(`DROP SCHEMA ${base.schema} CASCADE`);
      execFileSync('pg_restore', ['--dbname', base.url, '--exit-on-error', '--no-acl', copie]);
      const places = async () => (await base.admin.query<{ c: string; j: string }>(
        'SELECT cercle_id AS c, joueur_id AS j FROM membre ORDER BY 1, 2')).rows.map((l) => `${l.c} ${l.j}`);
      const avant = await places();
      if (mode === 'roles') await assert.rejects(lireLesCerclesDeLaCopie(menage), { code: '42883' }, 'sans ses droits, le ménage ne lit pas');
      else assert.deepEqual((await lireLesCerclesDeLaCopie(menage)).habites.ids, attendues.habites.ids);
      await installerBase(base.urlProprietaire, mode, { schema: base.schema });
      assert.deepEqual(await places(), avant, 'le pas des migrations ne touche ni aux cercles ni aux places');
      const lues = await lireLesCerclesDeLaCopie(menage);
      assert.deepEqual([lues.habites.ids, lues.dejaVides.ids], [attendues.habites.ids, attendues.dejaVides.ids]);
      assert.ok(lues.habites.ids.includes(habite.id) && lues.dejaVides.ids.includes(vide));
    });
  });
}

for (const mode of ['roles', 'repli'] as ModeRoles[]) {
  describe(`L’ordre des verrous d’un départ (lot 3 : les cercles, en ordre croissant, avant toute écriture), mode « ${mode} »`, () => {
    let base: BaseDeTest;
    let s: ServeurDeTest;
    const DIMANCHE = '2026-10-25';
    const J: Record<string, Joueur> = {};
    const membres = new Map<string, string>(); // « cercle:nom » → membre
    const jetons = new Map<string, string>();
    const C: Record<'d1' | 'd2' | 'x1' | 'x2' | 'q' | 'v1' | 'v2' | 'y1' | 'y2' | 'z1' | 'z2', string> = {
      d1: randomUUID(), d2: randomUUID(), x1: randomUUID(), x2: randomUUID(), q: randomUUID(), v1: randomUUID(), v2: randomUUID(),
      y1: randomUUID(), y2: randomUUID(), z1: randomUUID(), z2: randomUUID(),
    };
    /** Les transactions tenues par le test : une assertion qui échoue avant de les relâcher les laisse ouvertes. */
    const tenues = new Set<pg.PoolClient>();
    const jeton = async (nom: string) => {
      const deja = jetons.get(nom);
      if (deja) return deja;
      const j = await enTransaction(base.module('comptes'), {}, (c) =>
        ouvrirSession(c, s.config.secretSession as Buffer, (J[nom] as Joueur).id, new Date('2027-03-01T00:00:00Z')));
      jetons.set(nom, j);
      return j;
    };
    const membre = (cercle: string, nom: string) => membres.get(`${cercle}:${nom}`) as string;
    /** Une transaction de l'administrateur qui tient ces verrous (« cercle: » ou « joueur: », la clé du lot 1). */
    const tenir = async (cles: string[]) => {
      const c = await base.admin.connect();
      tenues.add(c);
      await c.query('BEGIN');
      for (const k of cles) await c.query('SELECT pg_advisory_xact_lock(hashtextextended($1, 0))', [k]);
      // Relâcher deux fois ne fait rien : le test relâche à son heure, et toujours à la fin (une assertion qui échoue
      // ne laisse rien tenu aux tests suivants).
      return async () => {
        if (!tenues.delete(c)) return;
        await c.query('ROLLBACK');
        c.release();
      };
    };
    /** `corps` avec ces verrous tenus, relâchés au plus tard à la fin. */
    const enTenant = async (cles: string[], corps: (relacher: () => Promise<void>) => Promise<void>) => {
      const relacher = await tenir(cles);
      try {
        await corps(relacher);
      } finally {
        await relacher();
      }
    };
    /** Les demandes de cette base qui attendent un verrou consultatif, avec le numéro de leur connexion. */
    const enAttente = async () => (await base.admin.query<{ pid: number }>(
      `SELECT pid FROM pg_locks WHERE locktype = 'advisory' AND NOT granted AND database = (SELECT oid FROM pg_database WHERE datname = current_database())`,
    )).rows.map((l) => l.pid);
    const attendreQue = async (condition: () => Promise<boolean>, quoi: string) => {
      const fin = Date.now() + 10_000;
      while (!(await condition())) {
        if (Date.now() > fin) throw new Error(`rien après 10 s : ${quoi}`);
        await new Promise((r) => setTimeout(r, 25));
      }
    };
    /** Ce que tient la connexion `pid` : ses verrous de cercle (accordés ou attendus), et si elle a déjà écrit ou pris une
     *  ligne (un verrou de table RowExclusiveLock, que prend toute écriture, ou RowShareLock, que prend un FOR UPDATE). */
    const tenuPar = async (pid: number) => {
      const cercles = (await base.admin.query<{ cercle: string; granted: boolean }>(
        `SELECT c.id::text AS cercle, l.granted FROM pg_locks l
           JOIN unnest($2::uuid[]) AS c(id)
             ON l.classid = ((hashtextextended('cercle:' || c.id::text, 0) >> 32) & 4294967295)::oid
            AND l.objid = (hashtextextended('cercle:' || c.id::text, 0) & 4294967295)::oid
          WHERE l.locktype = 'advisory' AND l.objsubid = 1 AND l.pid = $1 ORDER BY c.id`, [pid, Object.values(C)])).rows;
      const ecrit = (await base.admin.query(
        "SELECT 1 FROM pg_locks WHERE pid = $1 AND locktype = 'relation' AND mode IN ('RowExclusiveLock', 'RowShareLock')", [pid])).rowCount !== 0;
      return { cercles, ecrit };
    };
    const erreursDepuis = (avant: number) => s.journal.slice(avant).filter((l) => l.includes('"evenement":"erreur"') || l.includes('"erreur":'));

    before(async () => {
      base = await baseDeTest(mode);
      await contenuPublic(base);
      const noms = ['Ana', 'Bob', 'Cid', 'Dan', 'Eve', 'Fil', 'Gus', 'Hal', 'Pia', 'Kim', 'Lou', 'Rex', 'Sam', 'Uma', 'Ned', 'Ole', 'Pat',
        'Vic', 'Wes', 'Xan', 'Yan'];
      for (const nom of noms) J[nom] = await nouveauJoueur(base, `${nom}-L7V3`, nom[0] as string);
      for (const [cercle, noms] of [[C.d1, ['Ana', 'Bob', 'Cid', 'Dan']], [C.d2, ['Eve', 'Fil', 'Gus', 'Hal']], [C.x1, ['Kim', 'Pia']],
        [C.x2, ['Lou', 'Pia']], [C.q, ['Sam', 'Rex']], [C.v1, []], [C.v2, []],
        // Uma et Vic, chacune dans deux cercles : une manche ouverte pendant un départ (revue de la première partie de
        // l'intégration 3, remarque 3).
        [C.y1, ['Uma', 'Ned', 'Ole']], [C.y2, ['Uma', 'Pat']], [C.z1, ['Vic', 'Wes', 'Xan']], [C.z2, ['Vic', 'Yan']]] as const) {
        await base.admin.query("INSERT INTO cercle (id, intitule, entree_1, entree_2, entree_3) VALUES ($1, $2, 'T01', 'T02', 'T03')",
          [cercle, `Ordre-${cercle.slice(0, 4)}`]);
        for (const [i, nom] of noms.entries()) {
          const r = await base.admin.query<{ id: string }>(`INSERT INTO membre (id, cercle_id, joueur_id, rond, createur, arrive_le)
            VALUES (gen_random_uuid(), $1, $2, $3, $4, $5) RETURNING id`, [cercle, (J[nom] as Joueur).id, (J[nom] as Joueur).rond, i === 0,
            new Date(Date.UTC(2026, 9, 5, 8, 0, i))]);
          membres.set(`${cercle}:${nom}`, (r.rows[0] as { id: string }).id);
          // Les sept textes de la semaine, répondus : chacun serait Le Fidèle de son cercle ce dimanche (règle 12).
          await base.admin.query(
            `INSERT INTO compte_semaine (cercle_id, membre_id, semaine, points, raisons_trouvees, tentatives_subies, erreurs_subies,
               jours_avec_cartes, erreurs_faites, passes_faites, textes_repondus) VALUES ($1, $2, $3, 0, 0, 0, 0, 0, 0, 0, 7)`,
            [cercle, membre(cercle, nom), DIMANCHE]);
        }
      }
      // Les réponses de Ned et Ole au texte du mercredi (T06), que Uma devine à partir du mercredi 18h (remarque 3, plus bas).
      for (const [nom, r] of [['Ned', { position: 2, raison: 1 }], ['Ole', { position: 4, raison: 3 }]] as const) {
        const j = J[nom] as Joueur;
        await base.admin.query("INSERT INTO reponse (joueur_id, texte_id, moment, chiffre, consentement_id) VALUES ($1, 'T06', 'jour', $2, $3)",
          [j.id, chiffrerReponse(CLE_REPONSES_TEST, j.id, 'T06', r), j.consentement]);
      }
      // Le dimanche à 18h11 : la première lecture de la révélation fige les titres de la semaine (18h, plus le retard).
      s = await serveurDeTest(base, A_PARIS(DIMANCHE, 18, 11), CLES);
    });
    after(async () => {
      for (const c of tenues) {
        await c.query('ROLLBACK').catch(() => undefined);
        c.release();
      }
      await s?.fin();
      await base?.fin();
    });

    test('« Quitter » : Rex attend le verrou de son cercle sans avoir rien écrit ni pris aucune ligne', async () => {
      await enTenant([`cercle:${C.q}`], async (relacher) => {
        const r = s.demande('POST', '/api/cercle/quitter', { jeton: await jeton('Rex'), corps: { cercle: C.q, confirmation: 'quitter' } });
        await attendreQue(async () => (await enAttente()).length === 1, 'le départ de Rex attend le verrou de son cercle');
        const tenu = await tenuPar((await enAttente())[0] as number);
        assert.deepEqual(tenu, { cercles: [{ cercle: C.q, granted: false }], ecrit: false });
        await relacher();
        const fin = await r;
        assert.equal(fin.statut, 200, fin.texte);
        assert.equal((await base.admin.query('SELECT 1 FROM membre WHERE id = $1', [membre(C.q, 'Rex')])).rowCount, 0);
      });
    });

    test('« Tout effacer » : Pia, dans deux cercles, prend le premier verrou, attend le second, sans avoir rien écrit ; puis tout part', async () => {
      const [premier, second] = [C.x1, C.x2].sort() as [string, string];
      await enTenant([`cercle:${second}`], async (relacher) => {
        const r = s.demande('POST', '/api/tout-effacer', { jeton: await jeton('Pia'), corps: { confirmation: 'tout-effacer', apple: null } });
        await attendreQue(async () => (await enAttente()).length === 1, 'l’effacement de Pia attend le verrou de son second cercle');
        const tenu = await tenuPar((await enAttente())[0] as number);
        assert.deepEqual(tenu, { cercles: [{ cercle: premier, granted: true }, { cercle: second, granted: false }], ecrit: false });
        assert.equal((await base.admin.query('SELECT 1 FROM membre WHERE joueur_id = $1', [(J.Pia as Joueur).id])).rowCount, 2,
          'c’est le premier temps qui attend : ses deux places sont encore là');
        await relacher();
        const fin = await r;
        assert.equal(fin.statut, 200, fin.texte);
        assert.deepEqual(await restesDuJoueur(base.module('menage'), (J.Pia as Joueur).id), []);
        assert.equal((await base.admin.query('SELECT 1 FROM membre WHERE cercle_id = ANY ($1::uuid[])', [[C.x1, C.x2]])).rowCount, 2, 'Kim et Lou restent');
      });
    });

    // Revue de code du lot 7, second tour, constat 5 : la garde de « Tout effacer » contre une entrée glissée.
    test('« Tout effacer » : une entrée validée entre la lecture des cercles et le verrou du joueur fait recommencer l’effacement, qui aboutit', async () => {
      J.Ida = await nouveauJoueur(base, 'Ida-L7V3', 'I');
      J.Ulf = await nouveauJoueur(base, 'Ulf-L7V3', 'U');
      const [y1, y2] = [randomUUID(), randomUUID()];
      for (const [cercle, nom] of [[y1, 'Ida'], [y2, 'Ulf']] as const) {
        await base.admin.query("INSERT INTO cercle (id, intitule, entree_1, entree_2, entree_3) VALUES ($1, $2, 'T01', 'T02', 'T03')", [cercle, `Glisse-${nom}`]);
        await base.admin.query(`INSERT INTO membre (id, cercle_id, joueur_id, rond, createur, arrive_le) VALUES (gen_random_uuid(), $1, $2, $3, true, now())`,
          [cercle, (J[nom] as Joueur).id, (J[nom] as Joueur).rond]);
      }
      const ida = (J.Ida as Joueur).id;
      const avant = s.journal.length;
      // Une transaction tient le verrou d'Ida (la seconde clé de l'entrée) : « Tout effacer » lit son seul cercle, le
      // verrouille, puis attend. Pendant ce temps, cette transaction fait entrer Ida dans le cercle d'Ulf, et se valide.
      const c = await base.admin.connect();
      tenues.add(c);
      await c.query('BEGIN');
      await c.query('SELECT pg_advisory_xact_lock(hashtextextended($1, 0))', [`joueur:${ida}`]);
      const r = s.demande('POST', '/api/tout-effacer', { jeton: await jeton('Ida'), corps: { confirmation: 'tout-effacer', apple: null } });
      await attendreQue(async () => (await enAttente()).length === 1, '« Tout effacer » attend le verrou d’Ida');
      await c.query(`INSERT INTO membre (id, cercle_id, joueur_id, rond, createur, arrive_le) VALUES (gen_random_uuid(), $1, $2, 'I', false, now())`, [y2, ida]);
      await c.query('COMMIT');
      tenues.delete(c);
      c.release();
      const fin = await r;
      assert.equal(fin.statut, 200, fin.texte);
      const reprises = s.journal.slice(avant).map((l) => JSON.parse(l) as { evenement?: string; erreur?: string })
        .filter((l) => l.evenement === 'effacement' && l.erreur !== undefined);
      assert.equal(reprises.length, 1, 'le premier essai s’arrête, une fois, sur l’entrée glissée ; le second aboutit');
      assert.deepEqual(await restesDuJoueur(base.module('menage'), ida), []);
      assert.equal((await base.admin.query('SELECT 1 FROM membre WHERE cercle_id = $1', [y2])).rowCount, 1, 'Ulf reste dans son cercle');
    });

    test('le second temps de « Tout effacer », sous le ménage : le verrou des cercles quittés, avant d’effacer le joueur', async () => {
      const tia = await nouveauJoueur(base, 'Tia-L7V3', 'T');
      await enTenant([`cercle:${C.x1}`], async (relacher) => {
        const efface = toutEffacer(base.module('menage'), tia.id, A_PARIS(DIMANCHE, 18, 11), [C.x1]);
        await attendreQue(async () => (await enAttente()).length === 1, 'le second temps attend le verrou du cercle quitté');
        assert.deepEqual(await tenuPar((await enAttente())[0] as number), { cercles: [{ cercle: C.x1, granted: false }], ecrit: false });
        await relacher();
        assert.deepEqual(await efface, { joueurEfface: true, cerclesEffaces: 0 });
      });
    });

    test('le ménage de chaque jour : les deux cercles restés vides, verrouillés dans l’ordre avant la première écriture de la passe', async () => {
      const [premier, second] = [C.v1, C.v2].sort() as [string, string];
      await enTenant([`cercle:${second}`], async (relacher) => {
        const menage = passerLeMenage(base.module('menage'), A_PARIS(DIMANCHE, 18, 11));
        await attendreQue(async () => (await enAttente()).length === 1, 'le ménage attend le verrou du second cercle vide');
        const tenu = await tenuPar((await enAttente())[0] as number);
        assert.deepEqual(tenu, { cercles: [{ cercle: premier, granted: true }, { cercle: second, granted: false }], ecrit: false });
        await relacher();
        assert.equal((await menage).cerclesVides, 2);
        assert.equal((await base.admin.query('SELECT 1 FROM cercle WHERE id = ANY ($1::uuid[])', [[C.v1, C.v2]])).rowCount, 0);
      });
    });

    for (const [geste, cercle, partant, lecteur] of [['Quitter', 'd1', 'Bob', 'Ana'], ['Tout effacer', 'd2', 'Gus', 'Eve']] as const) {
      test(`« ${geste} » pendant que la révélation de ${lecteur}, le dimanche à 18h11, fige les titres : ni erreur, ni interblocage`, async () => {
        // Le départ est en vol : il tient le verrou de son cercle (sa première prise) et attend celui du joueur, que le
        // test tient. La révélation part alors. Sans verrou au figeage (cette copie, avant le lot 3), elle fige tout de
        // suite ; avec celui du lot 3, elle attend le cercle. Le test relâche quand elle a fini, ou quand elle attend.
        const k = C[cercle];
        const avant = s.journal.length;
        await enTenant([`joueur:${(J[partant] as Joueur).id}`], async (relacher) => {
          const depart = geste === 'Quitter'
            ? s.demande('POST', '/api/cercle/quitter', { jeton: await jeton(partant), corps: { cercle: k, confirmation: 'quitter' } })
            : s.demande('POST', '/api/tout-effacer', { jeton: await jeton(partant), corps: { confirmation: 'tout-effacer', apple: null } });
          await attendreQue(async () => (await enAttente()).length === 1, `le départ de ${partant} tient son cercle et attend`);
          let finie = false;
          const lecture = s.demande('GET', '/api/revelation', { jeton: await jeton(lecteur) }).finally(() => { finie = true; });
          await attendreQue(async () => finie || (await enAttente()).length === 2, `la révélation de ${lecteur} finit, ou attend`);
          await relacher();
          const [d, r] = await Promise.all([depart, lecture]);
          assert.equal(d.statut, 200, d.texte);
          assert.equal(r.statut, 200, r.texte);
          assert.deepEqual(erreursDepuis(avant), []);
          // Les titres sont figés une fois ; les restants y sont, Le Fidèle chacun ; le partant n'y est plus désigné.
          assert.deepEqual((await base.admin.query('SELECT titres_calcules FROM journee_cercle WHERE cercle_id = $1 AND jour = $2', [k, DIMANCHE])).rows,
            [{ titres_calcules: true }]);
          const fideles = (await base.admin.query<{ membre: string | null }>(
            "SELECT membre_id AS membre FROM titre WHERE cercle_id = $1 AND jour = $2 AND sorte = 'fidele'", [k, DIMANCHE])).rows.map((l) => l.membre);
          const restants = (cercle === 'd1' ? ['Ana', 'Cid', 'Dan'] : ['Eve', 'Fil', 'Hal']).map((n) => membre(k, n)).sort();
          assert.deepEqual(fideles.filter((m) => m !== null).sort(), restants);
          assert.equal((await base.admin.query('SELECT 1 FROM membre WHERE id = $1', [membre(k, partant)])).rowCount, 0);
        });
      });
    }

    // L'ouverture d'une manche après 18h11 fige l'éveil du jour dans tous les cercles du joueur, et un départ fige celui
    // du cercle qu'il quitte : la même ligne de `journee_cercle`. L'ouverture la fige après le verrou de son cercle, jamais
    // avant (routes/deviner.ts, `POST /api/deviner/ouvrir` ; intégration 3). Le départ est tenu en vol comme plus haut :
    // il tient le verrou de son cercle (sa première prise) et attend celui du joueur, que le test tient. Revue de la
    // première partie de l'intégration 3, remarque 3.
    test('Uma ouvre sa manche dans un cercle, le mercredi à 18h11, pendant qu’elle quitte l’autre : les deux finissent, sans interblocage', async () => {
      // Le mercredi à 18h11 : le jour de jeu du jeudi commence, et Uma devine les réponses de Ned et Ole au texte du
      // mercredi (le calendrier des tests n'a pas de texte autour du dimanche). L'horloge revient au dimanche à la fin.
      s.horloge.regler(A_PARIS(JOURS.mercredi, 18, 11));
      const avant = s.journal.length;
      try {
        await enTenant([`joueur:${(J.Uma as Joueur).id}`], async (relacher) => {
          const depart = s.demande('POST', '/api/cercle/quitter', { jeton: await jeton('Uma'), corps: { cercle: C.y2, confirmation: 'quitter' } });
          await attendreQue(async () => (await enAttente()).length === 1, 'le départ de Uma tient son cercle et attend');
          // L'ouverture ne prend que le verrou de son cercle, libre : elle fige les deux éveils et finit, le départ en vol.
          const o = await s.demande('POST', '/api/deviner/ouvrir', { jeton: await jeton('Uma'), corps: { cercle: C.y1 } });
          assert.equal(o.statut, 200, o.texte);
          await relacher();
          const d = await depart;
          assert.equal(d.statut, 200, d.texte);
          assert.deepEqual(d.json.donnees, { quitte: true });
        });
        assert.deepEqual(erreursDepuis(avant), []);
        assert.equal((await base.admin.query('SELECT 1 FROM membre WHERE id = $1', [membre(C.y2, 'Uma')])).rowCount, 0, 'Uma a quitté son second cercle');
        assert.equal((await base.admin.query('SELECT 1 FROM membre WHERE id = $1', [membre(C.y1, 'Uma')])).rowCount, 1, 'et reste dans le premier');
        assert.equal((await base.admin.query('SELECT 1 FROM manche WHERE cercle_id = $1', [C.y1])).rowCount, 1, 'la manche est ouverte');
        // L'éveil du jour, figé dans ses deux cercles, à la même ligne de jour.
        const jours = (await base.admin.query<{ cercle: string; jour: string }>(
          'SELECT cercle_id::text AS cercle, jour::text AS jour FROM journee_cercle WHERE cercle_id = ANY ($1::uuid[]) AND eveille IS NOT NULL ORDER BY jour DESC',
          [[C.y1, C.y2]])).rows;
        const dernier = jours[0]?.jour;
        assert.deepEqual(jours.filter((l) => l.jour === dernier).map((l) => l.cercle).sort(), [C.y1, C.y2].sort(), JSON.stringify(jours));
      } finally {
        s.horloge.regler(A_PARIS(DIMANCHE, 18, 11));
      }
    });

    test('Vic ouvre sa manche dans le cercle qu’elle quitte au même instant (deux appareils), le dimanche à 18h11 : le départ finit, l’ouverture le trouve fait, sans interblocage', async () => {
      // L'ordre inverse (l'éveil figé avant le verrou) bouclait ici : l'ouverture tenait la ligne de l'éveil et attendait
      // le verrou du cercle ; le départ tenait le verrou et attendait la ligne.
      const avant = s.journal.length;
      await enTenant([`joueur:${(J.Vic as Joueur).id}`], async (relacher) => {
        const depart = s.demande('POST', '/api/cercle/quitter', { jeton: await jeton('Vic'), corps: { cercle: C.z1, confirmation: 'quitter' } });
        await attendreQue(async () => (await enAttente()).length === 1, 'le départ de Vic tient son cercle et attend');
        const ouverture = s.demande('POST', '/api/deviner/ouvrir', { jeton: await jeton('Vic'), corps: { cercle: C.z1 } });
        await attendreQue(async () => (await enAttente()).length === 2, 'l’ouverture attend le verrou du cercle');
        await relacher();
        const [d, o] = await Promise.all([depart, ouverture]);
        assert.equal(d.statut, 200, d.texte);
        assert.deepEqual(d.json.donnees, { quitte: true });
        assert.equal(o.json.erreur, 'introuvable', o.texte);
      });
      assert.deepEqual(erreursDepuis(avant).filter((l) => !l.includes('"erreur":"introuvable"')), []);
      assert.equal((await base.admin.query('SELECT 1 FROM membre WHERE id = $1', [membre(C.z1, 'Vic')])).rowCount, 0);
      assert.equal((await base.admin.query('SELECT 1 FROM manche WHERE cercle_id = $1', [C.z1])).rowCount, 0, 'aucune manche ouverte dans le cercle quitté');
    });
  });
}

for (const mode of ['roles', 'repli'] as ModeRoles[]) {
  describe(`Le lien qui avait fait entrer le partant perd son heure (Juridique, constat 4), mode « ${mode} »`, () => {
    let base: BaseDeTest;
    let s: ServeurDeTest;
    before(async () => {
      base = await baseDeTest(mode);
      await contenuPublic(base);
      s = await serveurDeTest(base, A_PARIS(JOURS.mardi, 10), CLES);
    });
    after(async () => {
      await s?.fin();
      await base?.fin();
    });

    test('Rémi, entré par le lien de Noé, quitte le cercle : le lien garde « servi », sans heure ni jour ; il ne se rouvre pas, et le ménage le garde', async () => {
      const [noe, remi, paul] = [await nouveauJoueur(base, 'Noe-L7V4', 'N'), await nouveauJoueur(base, 'Remi-L7V4', 'R'),
        await nouveauJoueur(base, 'Paul-L7V4', 'P')];
      const cercle = await creerCercle(base, noe, 'Lien-L7V4');
      // Un lien dont le test connaît le jeton, comme celui que donne `POST /api/inviter` : la base n'en garde que l'empreinte.
      const brut = `lien-du-partant-${randomBytes(12).toString('hex')}`;
      const lien = { id: randomUUID(), jeton: empreinteDuLien(s.config.secretSession as Buffer, brut) };
      await commeJoueur(base, noe.id, (c) => c.query(
        `INSERT INTO invitation (id, sorte, empreinte_jeton, cercle_id, invitant_membre_id, accord_invitant_version, accord_invitant_le, expire_le)
         VALUES ($1, 'invite', $2, $3, $4, 1, now(), now() + interval '7 days')`, [lien.id, lien.jeton, cercle.id, cercle.membres.get(noe.id)]));
      await entrer(base, cercle, lien, remi);
      await base.admin.query('UPDATE invitation SET score_entree = 2 WHERE id = $1', [lien.id]);
      const ouvrir = async (qui: Joueur | null) => (await s.demande('POST', '/api/lien', {
        ...(qui === null ? {} : { jeton: await enTransaction(base.module('comptes'), {}, (c) =>
          ouvrirSession(c, s.config.secretSession as Buffer, qui.id, new Date('2027-03-01T00:00:00Z'))) }),
        corps: { jeton: brut },
      })).json.donnees;
      const servi = { etat: 'deja_servi', invitant: noe.pseudo };
      assert.deepEqual(await ouvrir(paul), servi, 'avant le départ, déjà servi');

      const r = await s.demande('POST', '/api/cercle/quitter', {
        jeton: await enTransaction(base.module('comptes'), {}, (c) => ouvrirSession(c, s.config.secretSession as Buffer, remi.id, new Date('2027-03-01T00:00:00Z'))),
        corps: { cercle: cercle.id, confirmation: 'quitter' },
      });
      assert.deepEqual(r.json.donnees, { quitte: true }, r.texte);
      // La ligne reste (elle bloque toute réutilisation, P-29 ; elle prouve l'accord de Noé, art. 7.1), sans Rémi, sans
      // score, et l'heure de la liaison devient la même valeur fixe pour tous les liens quittés : le 1er janvier 1970.
      assert.deepEqual((await base.admin.query(
        "SELECT invite_joueur_id, score_entree, lie_le = timestamptz 'epoch' AS sans_heure FROM invitation WHERE id = $1", [lien.id])).rows,
        [{ invite_joueur_id: null, score_entree: null, sans_heure: true }]);
      // Les états du lien ne bougent pas : servi, pour Rémi, pour un autre, et sans session.
      for (const qui of [remi, paul, null]) assert.deepEqual(await ouvrir(qui), servi, `ouvert par ${qui?.pseudo ?? 'personne'}`);
      // La liaison du défi (routes/entree.ts) ne le prend pas : il ne se rouvre jamais.
      const liaison = await commeJoueur(base, paul.id, (c) => c.query(
        `UPDATE invitation SET invite_joueur_id = $1, lie_le = instant_du_jeu() WHERE empreinte_jeton = $2 AND lie_le IS NULL
           AND expire_le > instant_du_jeu()`, [paul.id, lien.jeton]), lien.jeton);
      assert.equal(liaison.rowCount, 0);
      // Le ménage, après son échéance : la ligne reste, servie (les liens échus ne partent que s'ils n'ont jamais servi).
      await passerLeMenage(base.module('menage'), new Date(Date.now() + 8 * 86_400_000));
      assert.deepEqual((await base.admin.query("SELECT lie_le = timestamptz 'epoch' AS sans_heure FROM invitation WHERE id = $1", [lien.id])).rows,
        [{ sans_heure: true }]);
      assert.deepEqual(await ouvrir(paul), servi, 'après le ménage');
    });
  });
}

for (const mode of ['roles', 'repli'] as ModeRoles[]) {
  describe(`Le message du soir, seulement à qui a un cercle (lot 7, lecture prudente), mode « ${mode} »`, () => {
    let base: BaseDeTest;
    let s: ServeurDeTest;
    const J: Record<'Olga' | 'Bruno' | 'Carl', Joueur> = {} as Record<'Olga' | 'Bruno' | 'Carl', Joueur>;
    const chemins = new Map<string, string>(); // joueur → chemin de son navigateur abonné
    let famille: string;
    const jeton = (j: Joueur) => enTransaction(base.module('comptes'), {}, (c) =>
      ouvrirSession(c, s.config.secretSession as Buffer, j.id, new Date('2027-03-01T00:00:00Z')));
    /** Le planificateur à 18h ce jour-là, avec deux faux envoyeurs (Apple, les navigateurs) : à qui le message est parti. */
    const soir = async (jour: string) => {
      const apple: string[] = [];
      const web: string[] = [];
      const envoyeur: EnvoyeurApns = {
        async envoyer(j) { apple.push(j); return { statut: 200, raison: null, retirer: false }; },
        fermer() {},
      };
      const navigateurs: EnvoyeurWeb = { async envoyer(ab) { web.push(ab.jetonWeb); return { statut: 201, raison: null, retirer: false }; } };
      const p = creerPlanificateur({
        pools: { envoi: base.module('envoi'), menage: base.module('menage') }, envoyeur, web: { envoyeur: navigateurs, adressePublique: s.config.adressePublique },
        horloge: horlogeReglable(instantParis(jour, 18, 0)), journal: creerJournal(() => {}),
      });
      await p.tic();
      await p.attendreLeWeb();
      const qui = (jetons: string[], de: (j: Joueur) => string) =>
        (Object.keys(J) as (keyof typeof J)[]).filter((n) => jetons.includes(de(J[n]))).sort();
      return { apple: qui(apple, (j) => j.jeton), web: qui(web, (j) => chemins.get(j.id) as string) };
    };
    const abonnements = async (j: Joueur) => [
      (await base.admin.query('SELECT 1 FROM abonnement WHERE joueur_id = $1', [j.id])).rowCount,
      (await base.admin.query('SELECT 1 FROM abonnement_web WHERE joueur_id = $1', [j.id])).rowCount,
    ];

    before(async () => {
      base = await baseDeTest(mode);
      await contenuPublic(base);
      s = await serveurDeTest(base, A_PARIS(JOURS.mardi, 10), CLES);
      for (const nom of ['Olga', 'Bruno', 'Carl'] as const) J[nom] = await nouveauJoueur(base, `${nom}-L7V5`, nom[0] as string);
      const f = await creerCercle(base, J.Carl, 'Famille-L7V5');
      famille = f.id;
      for (const nom of ['Olga', 'Bruno'] as const) {
        await base.admin.query(`INSERT INTO membre (id, cercle_id, joueur_id, rond, createur, arrive_le) VALUES (gen_random_uuid(), $1, $2, $3, false, now())`,
          [famille, J[nom].id, J[nom].rond]);
      }
      await creerCercle(base, J.Bruno, 'Amis-L7V5');
      // Chacun a aussi un navigateur abonné (la porte web, migration de la porte web), sur sa session.
      for (const nom of ['Olga', 'Bruno', 'Carl'] as const) {
        const nav = fauxNavigateur(`L7V5${nom}`);
        chemins.set(J[nom].id, nav.chemin);
        await commeJoueur(base, J[nom].id, (c) => c.query(
          'INSERT INTO abonnement_web (id, joueur_id, session_id, jeton_web, cle_publique, cle_auth) VALUES ($1, $2, $3, $4, $5, $6)',
          [randomUUID(), J[nom].id, J[nom].sessionId, nav.chemin, nav.cles.p256dh, nav.cles.auth]));
      }
    });
    after(async () => {
      await s?.fin();
      await base?.fin();
    });

    test('Olga quitte son dernier cercle : plus de message à 18h, abonnements gardés ; elle crée un cercle : le message revient. Bruno, qui garde « Amis », le reçoit toujours', async () => {
      const tous = { apple: ['Bruno', 'Carl', 'Olga'], web: ['Bruno', 'Carl', 'Olga'] };
      assert.deepEqual(await soir(JOURS.lundi), tous, 'avant les départs, à tous');
      for (const nom of ['Olga', 'Bruno'] as const) {
        const r = await s.demande('POST', '/api/cercle/quitter', { jeton: await jeton(J[nom]), corps: { cercle: famille, confirmation: 'quitter' } });
        assert.deepEqual(r.json.donnees, { quitte: true }, r.texte);
      }
      assert.deepEqual(await soir(JOURS.mardi), { apple: ['Bruno', 'Carl'], web: ['Bruno', 'Carl'] }, 'Olga, sans cercle, ne reçoit rien');
      assert.deepEqual(await abonnements(J.Olga), [1, 1], 'ses abonnements restent');
      const r = await s.demande('POST', '/api/cercle', { jeton: await jeton(J.Olga), corps: { nom: 'Retour-L7V5' } });
      assert.equal(r.statut, 200, r.texte);
      assert.deepEqual(await soir(JOURS.mercredi), tous, 'rentrée dans un cercle, le message revient, sans redemander l’accord');
    });
  });
}

for (const mode of ['roles', 'repli'] as ModeRoles[]) {
  describe(`Les départs dans « Emporter mes données » (Juridique, art. 15), mode « ${mode} »`, () => {
    let base: BaseDeTest;
    let m: Monde;
    let s: ServeurDeTest;
    const jeton = (joueur: string) => enTransaction(base.module('comptes'), {}, (c) =>
      ouvrirSession(c, s.config.secretSession as Buffer, joueur, new Date('2027-04-01T00:00:00Z')));
    const fichierDe = async (joueur: string) => {
      const f = await s.demande('GET', '/api/reglages/donnees', { jeton: await jeton(joueur) });
      assert.equal(f.statut, 200, f.texte);
      return { texte: f.json.donnees.contenu as string, json: JSON.parse(f.json.donnees.contenu) as Record<string, any> };
    };
    const LIGNE = { jour: '2026-10-20', cercle: 'un cercle que tu as quitté, noté sous un identifiant, sans son nom',
      place: 'ta place dans ce cercle, notée sous un identifiant' };

    before(async () => {
      base = await baseDeTest(mode);
      m = await peupler(base);
      s = await serveurDeTest(base, new Date(MARDI_MIDI), CLES);
      const r = await s.demande('POST', '/api/cercle/quitter', { jeton: await jeton(m.hugo.id), corps: { cercle: m.b.id, confirmation: 'quitter' } });
      assert.deepEqual(r.json.donnees, { quitte: true }, r.texte);
    });
    after(async () => {
      await s?.fin();
      await base?.fin();
    });

    test('Hugo quitte « Amis » : son fichier montre le départ, le jour, le cercle et la place décrits, sans le numéro ni le nom du cercle, ni le numéro de la place ; l’en-tête le dit', async () => {
      const { texte, json } = await fichierDe(m.hugo.id);
      assert.deepEqual(json.departs_gardes_35_jours, [LIGNE]);
      assert.ok((json.lire_ce_fichier as string[]).includes(typographier(
        'Quand tu quittes un cercle, le jeu note aussi, à part, lequel, quelle place tu y avais et quel jour (« departs_gardes_35_jours »). Ta place est ton entrée dans ce cercle, pas un rang. Le cercle et la place sont notés sous des identifiants que ce fichier ne recopie pas. Le jeu garde cette note 35 jours : si une copie de secours sert après une panne, ton départ est refait.')));
      // Ni le numéro ni le nom du cercle ; ni le numéro de sa place quittée, que le journal garde (revue du troisième tour,
      // remarque 2).
      for (const v of [m.b.id, m.b.intitule, m.b.membres.get(m.hugo.id) as string]) assert.ok(!texte.includes(v), v);
    });

    test('le fichier de Paul ne montre pas le départ de Hugo ; au nom de Paul, la base ne montre aucune ligne du journal', async () => {
      assert.equal((await base.admin.query('SELECT 1 FROM depart')).rowCount, 1, 'le départ de Hugo est au journal');
      assert.deepEqual((await fichierDe(m.paul.id)).json.departs_gardes_35_jours, []);
      assert.deepEqual((await toutCeQuIlVoit(base, 'jeu', ['depart'], { joueur: m.paul.id })).depart, []);
      assert.equal((await toutCeQuIlVoit(base, 'jeu', ['depart'], { joueur: m.hugo.id })).depart?.length, 1, 'Hugo, lui, lit la sienne');
    });

    test('Hugo efface tout : il ne reste rien de lui au journal des départs', async () => {
      const r = await s.demande('POST', '/api/tout-effacer', { jeton: await jeton(m.hugo.id), corps: { confirmation: 'tout-effacer', apple: null } });
      assert.equal(r.statut, 200, r.texte);
      assert.equal((await base.admin.query('SELECT 1 FROM depart WHERE joueur_id = $1', [m.hugo.id])).rowCount, 0);
      assert.deepEqual(await restesDuJoueur(base.module('menage'), m.hugo.id), []);
    });
  });
}

for (const mode of ['roles', 'repli'] as ModeRoles[]) {
  describe(`L’interrupteur des cercles vides éteint (D-115, point A ; revue du second tour, constat 7), mode « ${mode} »`, () => {
    let base: BaseDeTest;
    let s: ServeurDeTest;
    const J = {} as Record<'Vera' | 'Walt', Joueur>;
    const C = {} as Record<'Vera' | 'Walt', string>;
    const jeton = (j: Joueur) => enTransaction(base.module('comptes'), {}, (c) =>
      ouvrirSession(c, s.config.secretSession as Buffer, j.id, new Date('2027-03-01T00:00:00Z')));
    const existe = async (cercle: string) => (await base.admin.query('SELECT 1 FROM cercle WHERE id = $1', [cercle])).rowCount === 1;

    before(async () => {
      base = await baseDeTest(mode);
      await contenuPublic(base);
      s = await serveurDeTest(base, A_PARIS(JOURS.mardi, 10), CLES);
      for (const nom of ['Vera', 'Walt'] as const) {
        J[nom] = await nouveauJoueur(base, `${nom}-R7`, nom[0] as string);
        C[nom] = (await creerCercle(base, J[nom], `Seul-${nom}-R7`)).id;
      }
      basculerLesCerclesVides(false);
    });
    after(async () => {
      basculerLesCerclesVides(true);
      await s?.fin();
      await base?.fin();
    });

    test('Vera quitte le cercle dont elle est la seule : le départ se fait, le cercle reste, vide ; le ménage le laisse', async () => {
      const r = await s.demande('POST', '/api/cercle/quitter', { jeton: await jeton(J.Vera), corps: { cercle: C.Vera, confirmation: 'quitter' } });
      assert.deepEqual(r.json.donnees, { quitte: true }, r.texte);
      assert.equal((await base.admin.query('SELECT 1 FROM membre WHERE cercle_id = $1', [C.Vera])).rowCount, 0);
      assert.equal(await existe(C.Vera), true, 'le cercle reste');
      assert.equal((await passerLeMenage(base.module('menage'), A_PARIS(JOURS.mardi, 11))).cerclesVides, 0);
      assert.equal(await existe(C.Vera), true, 'le ménage le laisse');
    });

    test('« Tout effacer » : Walt, seul dans son cercle, l’efface avec lui, l’interrupteur éteint (le chemin d’avant le lot 7)', async () => {
      const r = await s.demande('POST', '/api/tout-effacer', { jeton: await jeton(J.Walt), corps: { confirmation: 'tout-effacer', apple: null } });
      assert.equal(r.statut, 200, r.texte);
      assert.equal(await existe(C.Walt), false);
    });

    test('rallumé, le ménage suivant efface le cercle resté vide', async () => {
      basculerLesCerclesVides(true);
      assert.equal((await passerLeMenage(base.module('menage'), A_PARIS(JOURS.mardi, 12))).cerclesVides, 1);
      assert.equal(await existe(C.Vera), false);
    });
  });
}

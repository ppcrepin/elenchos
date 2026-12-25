// Le relecteur d'Apple qui quitte son cercle de démonstration (migration 0022 ; src/serveur/demonstration.ts,
// `effacerLesRelecteurs` ; outils/lien-relecture.ts, `--effacer` ; P-19 a), sur une base d'essai, par le vrai serveur
// HTTP, avec un lot inventé. Le défaut corrigé : « Quitter » range le cercle de démonstration et ses membres inventés ;
// sans marque durable, plus rien ne disait que ce compte était celui d'un relecteur, et ni l'outil ni le module du matin
// ne l'effaçaient plus. Les cas :
// - les relecteurs déjà en place quand 0022 se joue (membre du cercle, ou joueur provisoire lié à son lien) sont marqués ;
// - il quitte : l'outil (tous) et le module du matin (daté, 30 jours) l'effacent quand même ;
// - il quitte, puis crée son propre cercle ; il rejoint un vrai cercle avant de quitter : effacé, et le vrai cercle ne
//   perd que lui ;
// - « Tout effacer » (le cas témoin) : sa marque part avec lui ;
// - le compte du porteur qui essaie le lien (connecté, puis déconnecté et fondu dans son compte) n'est jamais marqué ni
//   effacé ; les vrais joueurs qui n'ont jamais touché un cercle de démonstration non plus.

import assert from 'node:assert/strict';
import { after, before, describe, test } from 'node:test';
import { lotInvente } from '../../outils/lot-invente.ts';
import { effacerTousLesRelecteurs, fabriquerLienDeRelecture } from '../../outils/lien-relecture.ts';
import { creerPoolModule, enTransaction } from '../../src/base/connexion.ts';
import { restesDuJoueur, toutEffacer } from '../../src/base/effacement.ts';
import { jouerMigrations, lireMigrations } from '../../src/base/migrations.ts';
import { appliquerDroits, DROITS } from '../../src/base/roles.ts';
import { composerLaCarte, enregistrerLaCarte } from '../../src/serveur/accord.ts';
import { b64url, empreinteIdentite } from '../../src/serveur/crypto.ts';
import { DUREE_DU_RELECTEUR_MS, effacerLesRelecteurs, matinDeLaDemonstration } from '../../src/serveur/demonstration.ts';
import { instantParis } from '../../src/serveur/horloge.ts';
import { ouvrirSession } from '../../src/serveur/sessions.ts';
import { importerLot, textesDEntree } from '../../src/serveur/textes.ts';
import {
  baseDeTest, CLE_REPONSES_TEST, creerCercle, entrer, inviter, nouveauJoueur, type BaseDeTest, type Cercle, type Joueur,
} from './aides.ts';
import { contenuJuste, jetonApple } from './aides-apple.ts';
import { ADRESSE_PUBLIQUE, CLE_APPLE, serveurDeTest, verificateurEtDefi, type ServeurDeTest } from './aides-serveur.ts';

const P = '2027-02-08';
const J = '2027-02-10';
const T0 = instantParis(J, 9, 0);
const HEURE_MS = 3_600_000;
const RESPONSABLE = 'Prénom Testeur-D7';
const MIGRATION = lireMigrations().find((m) => m.nom === '0022-relecteurs.sql');

for (const mode of ['roles', 'repli'] as const) describe(`le relecteur qui quitte son cercle de démonstration (0022), mode « ${mode} »`, () => {
  let base: BaseDeTest;
  let s: ServeurDeTest;
  let thomas: Joueur;
  let paul: Joueur;
  let porteur: Joueur;
  let famille: Cercle;
  let trio: [string, string, string];
  let lien = '';

  const jetonDuLien = (l: string) => l.split('#lien=')[1] as string;
  const demande = (jeton: string | null, methode: 'GET' | 'POST', chemin: string, corps?: unknown) =>
    s.demande(methode, chemin, { ...(jeton ? { jeton } : {}), ...(corps === undefined ? {} : { corps }) });
  const a = (t: number) => new Date(T0.getTime() + t * HEURE_MS);
  /** Le lien de relecture ouvert, la carte acceptée, la première réponse : le cercle naît. Rend la session provisoire. */
  const entrerParLeLien = async (): Promise<string> => {
    const carte = (await demande(null, 'GET', '/api/accord')).json.donnees;
    const r = await demande(null, 'POST', '/api/accord', {
      version: carte.version, empreinte: carte.empreinte, quinzeAnsEtPlus: true, jeton: jetonDuLien(lien),
    });
    assert.equal(r.statut, 200, r.texte);
    const jeton = r.json.donnees.jeton as string;
    assert.equal((await repondreEntree(jeton, trio[0])).statut, 200);
    return jeton;
  };
  const repondreEntree = (jeton: string, texte: string) =>
    demande(jeton, 'POST', '/api/entree/repondre', { texte, reponse: { position: 4, raison: 1 }, pari: 3, jeton: null });
  /** Le défi fini, le pseudo, puis Apple : la session du compte (créé, ou retrouvé par la fusion). */
  const compteAvecApple = async (jeton: string, pseudo: string, sub: string): Promise<string> => {
    for (const t of trio.slice(1)) assert.equal((await repondreEntree(jeton, t)).statut, 200);
    assert.deepEqual((await demande(jeton, 'POST', '/api/compte/pseudo', { pseudo })).json.donnees, { accepte: true });
    const { verificateur, defi } = verificateurEtDefi();
    const d = await demande(jeton, 'POST', '/api/connexion/debut', { voie: 'apple', but: 'creation', defi });
    assert.equal(d.statut, 200, d.texte);
    const r = await demande(jeton, 'POST', '/api/connexion/apple', {
      jetonIdentite: jetonApple(CLE_APPLE, contenuJuste(s.horloge.maintenant(), d.json.donnees.nonce, sub)), verificateur,
    });
    assert.equal(r.json.donnees?.etat, 'connecte', r.texte);
    return r.json.donnees.jeton as string;
  };
  /** Un relecteur entré par le lien à l'heure `t`, avec son compte, dans son cercle de démonstration. */
  const relecteur = async (t: number, pseudo: string) => {
    s.horloge.regler(a(t));
    const session = await compteAvecApple(await entrerParLeLien(), pseudo, `sub.${pseudo.toLowerCase()}.0001`);
    const id = (await base.admin.query<{ id: string }>('SELECT id FROM joueur WHERE pseudo = $1', [pseudo])).rows[0]?.id as string;
    const cercle = (await base.admin.query<{ c: string }>(
      'SELECT m.cercle_id AS c FROM membre m JOIN demonstration_cercle d ON d.cercle_id = m.cercle_id WHERE m.joueur_id = $1', [id])).rows[0]?.c as string;
    assert.ok(id && cercle);
    return { session, id, cercle };
  };
  const quitter = async (session: string, cercle: string) => {
    const r = await demande(session, 'POST', '/api/cercle/quitter', { cercle, confirmation: 'quitter' });
    assert.deepEqual([r.statut, r.json.donnees], [200, { quitte: true }], r.texte);
  };
  const existe = async (id: string) => (await base.admin.query('SELECT 1 FROM joueur WHERE id = $1', [id])).rowCount === 1;
  const reponsesDe = async (id: string) => Number((await base.admin.query<{ n: number }>(
    'SELECT count(*)::int AS n FROM reponse WHERE joueur_id = $1', [id])).rows[0]?.n);
  const marques = async () => (await base.admin.query<{ joueur: string; nait: Date }>(
    'SELECT joueur_id AS joueur, nait_le AS nait FROM demonstration_relecteur ORDER BY nait_le, joueur_id')).rows;
  const cerclesDeDemonstration = async () => (await base.admin.query('SELECT 1 FROM demonstration_cercle')).rowCount;
  /** `effacerLesRelecteurs`, comme le module du matin (daté) ou l'outil du porteur (null). */
  const effacer = (neesAvant: Date | null, maintenant: Date) =>
    enTransaction(base.module('menage'), { instant: maintenant }, (c) => effacerLesRelecteurs(c, { neesAvant, maintenant }));
  /** Les vrais joueurs, jamais touchés : présents, avec leurs places. */
  const lesVraisRestent = async () => {
    for (const j of [thomas, paul, porteur]) assert.ok(await existe(j.id), j.pseudo);
    assert.equal((await base.admin.query('SELECT 1 FROM membre WHERE cercle_id = $1', [famille.id])).rowCount, 2);
  };

  before(async () => {
    base = await baseDeTest(mode);
    const r = await importerLot(base.module('proprietaire'), {
      octets: Buffer.from(JSON.stringify(lotInvente({ premierJour: P }))), confirmations: new Set(), premierJour: P, maintenant: T0, enLigne: false,
    });
    assert.equal(r.issue, 'importe');
    assert.equal(await enregistrerLaCarte(base.module('proprietaire'), composerLaCarte(RESPONSABLE)), 1);
    s = await serveurDeTest(base, T0, { CLE_REPONSES: b64url(CLE_REPONSES_TEST), RESPONSABLE });
    trio = (await enTransaction(base.module('jeu'), {}, (c) => textesDEntree(c))).map((t) => t.id) as [string, string, string];
    thomas = await nouveauJoueur(base, 'Thomas-R1', 'T');
    paul = await nouveauJoueur(base, 'Paul-R1', 'P');
    famille = await creerCercle(base, thomas, 'Famille-R1');
    await entrer(base, famille, await inviter(base, famille, thomas), paul);
    // Le porteur : un compte qui existe, avec son identité d'Apple et son propre cercle.
    porteur = await nouveauJoueur(base, 'Porteur-R1', 'O');
    await base.admin.query("UPDATE identite SET empreinte = $1 WHERE joueur_id = $2 AND voie = 'apple'",
      [empreinteIdentite(s.config.cleIdentites as Buffer, 'identite', 'apple:sub.porteur.r1'), porteur.id]);
    await creerCercle(base, porteur, 'Chez-Porteur-R1');
    lien = await fabriquerLienDeRelecture(base.module('proprietaire'), {
      secret: s.config.secretSession as Buffer, adressePublique: ADRESSE_PUBLIQUE, maintenant: T0,
    });
  });
  after(async () => {
    await s?.fin();
    await base?.fin();
  });

  test('la migration marque les relecteurs déjà en place : le membre du cercle, et le joueur provisoire lié à son lien', async () => {
    assert.ok(MIGRATION);
    // Une base d'avant 0022 : la dernière migration, retirée par son propriétaire (elle n'ajoute qu'une table et un
    // déclencheur), puis rejouée comme au démarrage d'un serveur qui la connaît.
    const proprietaire = creerPoolModule(base.urlProprietaire, 'proprietaire', mode, { schema: base.schema, max: 1 });
    try {
      await proprietaire.query('DROP TABLE demonstration_relecteur');
      await proprietaire.query('DROP FUNCTION demonstration_marquer_relecteur() CASCADE');
      await proprietaire.query('DELETE FROM migration WHERE numero = 22');
      const r0 = await relecteur(0, 'Relecteur-R0');
      s.horloge.regler(a(0.5));
      await entrerParLeLien();
      const p0 = (await base.admin.query<{ id: string }>("SELECT id FROM joueur WHERE etat = 'provisoire'")).rows.map((l) => l.id);
      assert.equal(p0.length, 1);
      assert.equal(await jouerMigrations(proprietaire, lireMigrations()), 1);
      if (mode === 'roles') {
        const c = await proprietaire.connect();
        try {
          await appliquerDroits(c, DROITS);
        } finally {
          c.release();
        }
      }
      const nees = (await base.admin.query<{ nait: Date }>('SELECT nait_le AS nait FROM demonstration_cercle ORDER BY nait_le')).rows.map((l) => l.nait);
      assert.deepEqual(await marques(), [{ joueur: r0.id, nait: nees[0] }, { joueur: p0[0], nait: nees[1] }]);
      // Il quitte : le cercle et ses membres inventés partent ; sa marque reste, et l'outil l'efface quand même.
      await quitter(r0.session, r0.cercle);
      assert.ok(await existe(r0.id));
      assert.ok(await reponsesDe(r0.id) >= 3, 'il garde ses réponses d’entrée');
      assert.equal(await effacer(null, a(1)), 2);
      assert.ok(!(await existe(r0.id)));
      assert.deepEqual(await restesDuJoueur(base.module('menage'), r0.id), []);
      assert.equal(await cerclesDeDemonstration(), 0);
      assert.deepEqual(await marques(), []);
      await lesVraisRestent();
    } finally {
      await proprietaire.end();
    }
  });

  test('il quitte : son cercle part, son compte reste avec ses réponses ; le module du matin l’efface à 30 jours, pas avant', async () => {
    const r1 = await relecteur(2, 'Relecteur-R2');
    const nait = (await marques()).find((m) => m.joueur === r1.id)?.nait as Date;
    assert.ok(nait, 'marqué dès la naissance de son cercle');
    await quitter(r1.session, r1.cercle);
    assert.equal((await base.admin.query('SELECT 1 FROM cercle WHERE id = $1', [r1.cercle])).rowCount, 0);
    assert.ok(await reponsesDe(r1.id) >= 3);
    // Daté avant sa naissance : rien.
    assert.equal(await effacer(new Date(nait.getTime() - 60_000), a(3)), 0);
    assert.ok(await existe(r1.id));
    // Le module du matin, 30 jours moins une heure, puis 30 jours plus une heure.
    const pools = { jeu: base.module('jeu'), menage: base.module('menage') };
    const presque = new Date(nait.getTime() + DUREE_DU_RELECTEUR_MS - HEURE_MS);
    assert.equal((await matinDeLaDemonstration({ pools, cle: CLE_REPONSES_TEST, maintenant: presque })).relecteursEffaces, 0);
    assert.ok(await existe(r1.id));
    const trente = new Date(nait.getTime() + DUREE_DU_RELECTEUR_MS + HEURE_MS);
    assert.equal((await matinDeLaDemonstration({ pools, cle: CLE_REPONSES_TEST, maintenant: trente })).relecteursEffaces, 1);
    assert.ok(!(await existe(r1.id)));
    assert.deepEqual(await restesDuJoueur(base.module('menage'), r1.id), []);
    await lesVraisRestent();
  });

  test('il quitte, puis crée son propre cercle : effacé, son cercle avec lui', async () => {
    const r = await relecteur(4, 'Relecteur-R4');
    await quitter(r.session, r.cercle);
    const cree = await demande(r.session, 'POST', '/api/cercle', { nom: 'Mon cercle R4' });
    assert.equal(cree.statut, 200, cree.texte);
    const sien = (await base.admin.query<{ c: string }>('SELECT cercle_id AS c FROM membre WHERE joueur_id = $1', [r.id])).rows.map((l) => l.c);
    assert.equal(sien.length, 1);
    assert.equal(await effacer(a(4.5), a(5)), 1);
    assert.ok(!(await existe(r.id)));
    assert.equal((await base.admin.query('SELECT 1 FROM cercle WHERE id = $1', [sien[0]])).rowCount, 0);
    await lesVraisRestent();
  });

  test('il rejoint un vrai cercle avant de quitter : effacé ; le vrai cercle ne perd que lui', async () => {
    const r = await relecteur(6, 'Relecteur-R6');
    await entrer(base, famille, await inviter(base, famille, thomas), { id: r.id, rond: 'R' } as Joueur);
    assert.equal((await base.admin.query('SELECT 1 FROM membre WHERE cercle_id = $1', [famille.id])).rowCount, 3);
    await quitter(r.session, r.cercle);
    assert.equal(await effacer(null, a(7)), 1);
    assert.ok(!(await existe(r.id)));
    assert.deepEqual(await restesDuJoueur(base.module('menage'), r.id), []);
    await lesVraisRestent();
  });

  test('« Tout effacer » (le cas témoin) : sa marque part avec lui, et l’outil ne trouve plus personne', async () => {
    const r = await relecteur(8, 'Relecteur-R8');
    assert.equal((await marques()).length, 1);
    assert.equal((await toutEffacer(base.module('menage'), r.id, a(8.5))).joueurEfface, true);
    assert.deepEqual(await restesDuJoueur(base.module('menage'), r.id), []);
    assert.deepEqual(await marques(), []);
    assert.equal(await cerclesDeDemonstration(), 0);
    assert.equal(await effacerTousLesRelecteurs(base.module('menage'), a(9)), 0);
    await lesVraisRestent();
  });

  test('le porteur qui essaie le lien n’est jamais marqué ni effacé : connecté, le lien ne lui ouvre rien ; déconnecté, il se fond dans son compte', async () => {
    s.horloge.regler(a(10));
    const session = await enTransaction(base.module('comptes'), {}, (c) =>
      ouvrirSession(c, s.config.secretSession as Buffer, porteur.id, new Date(a(10).getTime() + 90 * 24 * HEURE_MS)));
    assert.deepEqual((await demande(session, 'POST', '/api/lien', { jeton: jetonDuLien(lien) })).json.donnees, { etat: 'inconnu' });
    assert.deepEqual(await marques(), []);
    // Déconnecté (un autre téléphone) : un joueur provisoire, marqué à la naissance de son cercle…
    const provisoire = await entrerParLeLien();
    assert.equal((await marques()).length, 1);
    // … qui retrouve le compte du porteur avec Apple : il s'y fond, et part ; sa marque et son cercle partent avec lui.
    await compteAvecApple(provisoire, 'Autre-R10', 'sub.porteur.r1');
    assert.deepEqual(await marques(), []);
    assert.equal(await cerclesDeDemonstration(), 0);
    assert.equal(await effacer(null, a(11)), 0);
    assert.equal(await effacerTousLesRelecteurs(base.module('menage'), a(11)), 0);
    await lesVraisRestent();
    assert.equal((await base.admin.query('SELECT 1 FROM membre WHERE joueur_id = $1', [porteur.id])).rowCount, 1, 'son cercle, rien d’autre');
  });

  test('la marque : posée par la naissance seule, jamais par le jeu ; lue par le ménage seul', async () => {
    await assert.rejects(enTransaction(base.module('jeu'), { joueur: thomas.id }, (c) => c.query(
      'INSERT INTO demonstration_relecteur (joueur_id, nait_le) VALUES ($1, now())', [thomas.id])), /permission denied|row-level security/);
    for (const m of ['jeu', 'comptes', 'envoi'] as const) {
      const lu = enTransaction(base.module(m), { joueur: thomas.id }, (c) => c.query('SELECT 1 FROM demonstration_relecteur'));
      if (mode === 'roles') await assert.rejects(lu, /permission denied/);
      else assert.equal((await lu).rowCount, 0);
    }
  });
});

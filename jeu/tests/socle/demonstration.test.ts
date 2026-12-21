// Le lien de relecture et le cercle de démonstration du relecteur d'Apple (travail 2-10 ; CONTRAT.md, 2.16 ;
// DECISIONS-TECHNIQUES 1.16 ; donnees.md, P-19 a ; migration 0009 ; src/serveur/demonstration.ts ;
// outils/lien-relecture.ts), sur une base d'essai, par le vrai serveur HTTP, avec un lot inventé :
// - la marque ne se pose que par l'outil et par le lien, jamais par une route ; ouvrir le lien n'écrit rien (P-29) ;
// - la première réponse fait naître un cercle neuf : quatre membres inventés, présents avant la fermeture du texte de la
//   veille, avec leurs réponses (arbitrage A) ; deux ouvertures donnent deux cercles ; le lien de relecture n'est jamais
//   lié, il resert ;
// - le relecteur finit son défi, crée son compte avec Apple, entre dans le cercle, et sa manche a des cartes ;
// - aucune invitation ne part d'un cercle marqué (`introuvable`), et l'écran Inviter le sait ;
// - un compte qui ouvre le lien n'y entre pas (l'arbitrage B n'est pas actif), ni par le lien ni par la fusion ;
// - rien d'un cercle de démonstration n'entre dans un total ; rien avant 18h ; la ligne rouge du cloisonnement ;
// - le module du matin fait répondre les seuls membres inventés, une fois ; il efface le relecteur à 30 jours ;
// - « Tout effacer », le joueur provisoire effacé à 7 jours, l'outil : le cercle et ses membres inventés partent avec
//   la dernière vraie personne, et le traceur est introuvable.

import assert from 'node:assert/strict';
import { after, before, describe, test } from 'node:test';
import type { Aujourdhui, EtapeDeviner } from '../../src/contrat.ts';
import { lotInvente } from '../../outils/lot-invente.ts';
import { effacerTousLesRelecteurs, fabriquerLienDeRelecture, retirerLesLiensDeRelecture } from '../../outils/lien-relecture.ts';
import { enTransaction } from '../../src/base/connexion.ts';
import { restesDuJoueur, toutEffacer } from '../../src/base/effacement.ts';
import { passerLeMenage } from '../../src/base/menage.ts';
import { composerLaCarte, enregistrerLaCarte } from '../../src/serveur/accord.ts';
import { b64url } from '../../src/serveur/crypto.ts';
import { DUREE_DU_RELECTEUR_MS, matinDeLaDemonstration, NOM_DU_CERCLE, PERSONNAGES } from '../../src/serveur/demonstration.ts';
import { fermetureDuJour, instantParis } from '../../src/serveur/horloge.ts';
import { ouvrirSession } from '../../src/serveur/sessions.ts';
import { importerLot, texteDuJour, textesDEntree } from '../../src/serveur/textes.ts';
import {
  baseDeTest, CLE_REPONSES_TEST, commeJoueur, creerCercle, entrer, inviter, nouveauJoueur, repondre, type BaseDeTest, type Cercle,
  type Joueur,
} from './aides.ts';
import { lecturesSansEffet } from './aides-lectures.ts';
import { contenuJuste, jetonApple } from './aides-apple.ts';
import { ADRESSE_PUBLIQUE, CLE_APPLE, serveurDeTest, verificateurEtDefi, type ServeurDeTest } from './aides-serveur.ts';

const P = '2027-02-08';
const J = '2027-02-10'; // le jour de jeu du premier passage : on y devine le texte du 9, on répond à celui du 10
const MERCREDI_11H = instantParis(J, 11, 0);
const RESPONSABLE = 'Prénom Testeur-D7';
const JOUR_MS = 86_400_000;
const cles = (o: object) => Object.keys(o).sort();

for (const mode of ['roles', 'repli'] as const) describe(`le lien de relecture et le cercle de démonstration (2-10), mode « ${mode} »`, () => {
  let base: BaseDeTest;
  let s: ServeurDeTest;
  let thomas: Joueur;
  let paul: Joueur;
  let famille: Cercle;
  let trio: [string, string, string];
  let veille: string;
  let duJour: string;
  let lienRelecture = '';
  const sessions = new Map<string, string>();
  /** Tout ce que le serveur a répondu aux relecteurs (pour le traceur), et à Thomas et Paul. */
  const recuParLesRelecteurs: string[] = [];
  const recuParLaFamille: string[] = [];

  const sessionDe = async (j: Joueur): Promise<string> => {
    const deja = sessions.get(j.id);
    if (deja) return deja;
    const jeton = await enTransaction(base.module('comptes'), {}, (c) =>
      ouvrirSession(c, s.config.secretSession as Buffer, j.id, new Date(MERCREDI_11H.getTime() + 90 * JOUR_MS)));
    sessions.set(j.id, jeton);
    return jeton;
  };
  const relecteur = async (jeton: string | null, methode: 'GET' | 'POST', chemin: string, corps?: unknown) => {
    const r = await s.demande(methode, chemin, { ...(jeton ? { jeton } : {}), ...(corps === undefined ? {} : { corps }) });
    recuParLesRelecteurs.push(r.texte);
    return r;
  };
  const famillier = async (j: Joueur, methode: 'GET' | 'POST', chemin: string, corps?: unknown) => {
    const r = await s.demande(methode, chemin, { jeton: await sessionDe(j), ...(corps === undefined ? {} : { corps }) });
    recuParLaFamille.push(r.texte);
    return r;
  };
  const jetonDuLien = (lien: string) => lien.split('#lien=')[1] as string;
  /** La carte acceptée avec le lien de relecture : la session provisoire. */
  const accepter = async (): Promise<string> => {
    const carte = (await relecteur(null, 'GET', '/api/accord')).json.donnees;
    const r = await relecteur(null, 'POST', '/api/accord', {
      version: carte.version, empreinte: carte.empreinte, quinzeAnsEtPlus: true, jeton: jetonDuLien(lienRelecture),
    });
    assert.equal(r.statut, 200, r.texte);
    return r.json.donnees.jeton as string;
  };
  const repondreEntree = (jeton: string, texte: string, pari = 3) =>
    relecteur(jeton, 'POST', '/api/entree/repondre', { texte, reponse: { position: 4, raison: 1 }, pari, jeton: null });
  /** Le défi fini, le pseudo choisi, puis le compte avec Apple : la session du compte. */
  const compteAvecApple = async (jeton: string, pseudo: string, sub: string): Promise<string> => {
    for (const t of trio.slice(1)) assert.equal((await repondreEntree(jeton, t)).statut, 200);
    assert.deepEqual((await relecteur(jeton, 'POST', '/api/compte/pseudo', { pseudo })).json.donnees, { accepte: true });
    const { verificateur, defi } = verificateurEtDefi();
    const d = await relecteur(jeton, 'POST', '/api/connexion/debut', { voie: 'apple', but: 'creation', defi });
    assert.equal(d.statut, 200, d.texte);
    const r = await relecteur(jeton, 'POST', '/api/connexion/apple', {
      jetonIdentite: jetonApple(CLE_APPLE, contenuJuste(s.horloge.maintenant(), d.json.donnees.nonce, sub)), verificateur,
    });
    assert.equal(r.json.donnees?.etat, 'connecte', r.texte);
    return r.json.donnees.jeton as string;
  };
  const cerclesDeDemonstration = async () =>
    (await base.admin.query<{ cercle: string }>('SELECT cercle_id AS cercle FROM demonstration_cercle ORDER BY nait_le, cercle_id')).rows.map((l) => l.cercle);
  const provisoires = async () => (await base.admin.query<{ id: string }>("SELECT id FROM joueur WHERE etat = 'provisoire' ORDER BY cree_le, id")).rows.map((l) => l.id);
  const compteur = async (sorte: string) => Number((await base.admin.query<{ n: number }>(
    'SELECT coalesce(sum(nombre), 0)::int AS n FROM compteur WHERE sorte = $1', [sorte])).rows[0]?.n ?? 0);

  before(async () => {
    base = await baseDeTest(mode);
    const lot = lotInvente({ premierJour: P });
    const r = await importerLot(base.module('proprietaire'), {
      octets: Buffer.from(JSON.stringify(lot)), confirmations: new Set(), premierJour: P, maintenant: MERCREDI_11H, enLigne: false,
    });
    assert.equal(r.issue, 'importe');
    assert.equal(await enregistrerLaCarte(base.module('proprietaire'), composerLaCarte(RESPONSABLE)), 1);
    s = await serveurDeTest(base, MERCREDI_11H, { CLE_REPONSES: b64url(CLE_REPONSES_TEST), RESPONSABLE });
    trio = (await enTransaction(base.module('jeu'), {}, (c) => textesDEntree(c))).map((t) => t.id) as [string, string, string];
    veille = (await enTransaction(base.module('jeu'), {}, (c) => texteDuJour(c, '2027-02-09')))?.id as string;
    duJour = (await enTransaction(base.module('jeu'), {}, (c) => texteDuJour(c, J)))?.id as string;
    assert.ok(veille && duJour);
    // Un vrai cercle, « Famille » : Thomas et Paul, avec leurs réponses d'entrée et celle de Thomas au texte de la veille.
    thomas = await nouveauJoueur(base, 'Thomas-D7', 'T');
    paul = await nouveauJoueur(base, 'Paul-Trace7', 'P');
    for (const j of [thomas, paul]) {
      await commeJoueur(base, j.id, async (c) => {
        for (const t of trio) await repondre(c, j, t, { position: 2, raison: 1 }, 'entree');
      }, undefined, MERCREDI_11H);
    }
    famille = await creerCercle(base, thomas, 'Famille-Trace7');
    await entrer(base, famille, await inviter(base, famille, thomas), paul);
    lienRelecture = await fabriquerLienDeRelecture(base.module('proprietaire'), {
      secret: s.config.secretSession as Buffer, adressePublique: ADRESSE_PUBLIQUE, maintenant: MERCREDI_11H,
    });
  });
  after(async () => {
    await s?.fin();
    await base?.fin();
  });

  test('le lien de relecture : fabriqué par l’outil (30 jours, empreinte seule) ; jamais par le jeu ; la marque, jamais par une route', async () => {
    assert.match(lienRelecture, /^https:\/\/elenchos\.exemple\.invalid\/invitation#lien=[A-Za-z0-9_-]{43}$/);
    const l = (await base.admin.query<{ sorte: string; expire: Date; lie: Date | null; cercle: string | null }>(
      "SELECT sorte, expire_le AS expire, lie_le AS lie, cercle_id AS cercle FROM invitation WHERE sorte = 'relecture'")).rows;
    assert.deepEqual(l, [{ sorte: 'relecture', expire: new Date(MERCREDI_11H.getTime() + 30 * JOUR_MS), lie: null, cercle: null }]);
    // Le module du jeu ne peut ni fabriquer un lien de relecture, ni poser la marque, ni appeler la naissance sans le lien.
    await assert.rejects(commeJoueur(base, thomas.id, (c) => c.query(
      "INSERT INTO invitation (id, sorte, empreinte_jeton, expire_le) VALUES (gen_random_uuid(), 'relecture', $1, now() + interval '1 day')",
      ['b'.repeat(64)])), /row-level security|violates/);
    // (En mode « roles », le rôle du jeu n'a pas le droit d'écrire ; en mode « repli », la règle de la table refuse.)
    await assert.rejects(commeJoueur(base, thomas.id, (c) => c.query(
      'INSERT INTO demonstration_cercle (cercle_id, nait_le) VALUES ($1, now())', [famille.id])), /permission denied|row-level security/);
    if (mode === 'roles') await assert.rejects(commeJoueur(base, thomas.id, (c) => c.query('DELETE FROM demonstration_cercle')), /permission denied/);
    else assert.equal((await commeJoueur(base, thomas.id, (c) => c.query('DELETE FROM demonstration_cercle'))).rowCount, 0);
    const naissance = await commeJoueur(base, thomas.id, (c) => c.query<{ ok: boolean }>(
      "SELECT demonstration_naitre($1, '{}'::jsonb) AS ok", ['c'.repeat(64)]));
    assert.equal(naissance.rows[0]?.ok, false);
    // Une réponse inventée pour un vrai joueur : refusée sans rien écrire.
    const r = await commeJoueur(base, thomas.id, (c) => c.query<{ ok: boolean }>(
      "SELECT demonstration_repondre($1, $2, 'jour', $3) AS ok", [paul.id, duJour, Buffer.alloc(31)]));
    assert.equal(r.rows[0]?.ok, false);
    // Un lien de relecture n'est jamais lié, même par la base.
    await assert.rejects(base.admin.query("UPDATE invitation SET lie_le = now() WHERE sorte = 'relecture'"), /invitation_relecture_jamais_liee/);
    assert.deepEqual(await cerclesDeDemonstration(), []);
  });

  let premier = '';
  test('ouvrir le lien n’écrit rien : le premier texte du trio, et le visage de l’invitant à venir (Camille), rien d’autre', async () => {
    const statuts = await lecturesSansEffet(s, base, [['POST', '/api/lien', { corps: { jeton: jetonDuLien(lienRelecture) } }]]);
    assert.deepEqual(statuts, [200, 200]);
    const o = (await relecteur(null, 'POST', '/api/lien', { jeton: jetonDuLien(lienRelecture) })).json.donnees;
    assert.deepEqual(cles(o), ['dejaInscrit', 'etat', 'invitant', 'mode', 'premierTexte', 'reprise']);
    assert.deepEqual([o.etat, o.mode, o.dejaInscrit, o.reprise, o.premierTexte.id], ['ouvert', 'invite', false, null, trio[0]]);
    assert.deepEqual(o.invitant, { id: '00000000-0000-0000-0000-000000000000', pseudo: 'Camille', rond: 'C' });
    assert.deepEqual(await cerclesDeDemonstration(), []);
    // « Qui, durée, droits » sur la carte (revue de Cohérence, écart 6) : les blancs de N6, avant l'accord, sans session.
    const droitsAvant = await relecteur(null, 'GET', '/api/droits');
    assert.equal(droitsAvant.statut, 200, droitsAvant.texte);
    assert.equal(droitsAvant.json.donnees.responsable, RESPONSABLE);
    // L'accord crée le joueur provisoire et son défi en cours, sur le lien de relecture ; toujours pas de cercle.
    premier = await accepter();
    // Après l'accord, avec la session provisoire : les mêmes blancs.
    assert.deepEqual((await relecteur(premier, 'GET', '/api/droits')).json.donnees, droitsAvant.json.donnees);
    const etat = (await relecteur(premier, 'GET', '/api/etat')).json.donnees;
    assert.deepEqual(etat.parcours, { etape: 'entree', mode: 'invite', invitant: o.invitant, faits: 0 });
    assert.deepEqual(await cerclesDeDemonstration(), []);
  });

  let cercleUn = '';
  test('la première réponse fait naître un cercle neuf : quatre membres inventés, présents avant la fermeture du texte de la veille (arbitrage A)', async () => {
    const r = await repondreEntree(premier, trio[0], 5);
    assert.equal(r.statut, 200, r.texte);
    // La révélation immédiate porte la réponse de Camille, l'invitante inventée, comme celle de tout invitant.
    assert.ok(r.json.donnees.reponseInvitant !== null);
    assert.ok(['juste', 'faux'].includes(r.json.donnees.pari.verdict));
    const cercles = await cerclesDeDemonstration();
    assert.equal(cercles.length, 1);
    cercleUn = cercles[0] as string;
    const membres = (await base.admin.query<{ pseudo: string; rond: string; createur: boolean; arrive: Date; etat: string; rang: number }>(
      `SELECT j.pseudo, m.rond, m.createur, m.arrive_le AS arrive, j.etat, d.rang FROM membre m JOIN joueur j ON j.id = m.joueur_id
         JOIN demonstration_joueur d ON d.joueur_id = j.id WHERE m.cercle_id = $1 ORDER BY m.arrive_le`, [cercleUn])).rows;
    assert.deepEqual(membres.map((m) => [m.pseudo, m.rond, m.createur, m.etat, m.rang]),
      PERSONNAGES.map((p, i) => [p.pseudo, p.rond, i === 0, 'compte', i + 1]));
    for (const m of membres) assert.ok(m.arrive.getTime() < fermetureDuJour('2027-02-09').getTime(), 'présent avant la fermeture du texte de la veille');
    assert.equal((await base.admin.query('SELECT intitule FROM cercle WHERE id = $1', [cercleUn])).rows[0]?.intitule, NOM_DU_CERCLE);
    // Sans identité, sans session, sans abonnement (P-19 a).
    for (const t of ['identite', 'session', 'abonnement']) {
      assert.equal((await base.admin.query(`SELECT 1 FROM ${t} WHERE joueur_id IN (SELECT joueur_id FROM demonstration_joueur)`)).rowCount, 0, t);
    }
    // Leurs réponses : les trois d'entrée, le texte de la veille et celui du jour (déjà ouvert à 11h).
    const reponses = (await base.admin.query<{ texte: string; n: number }>(
      `SELECT texte_id AS texte, count(*)::int AS n FROM reponse WHERE joueur_id IN (SELECT joueur_id FROM demonstration_joueur)
        GROUP BY texte_id ORDER BY texte_id`)).rows;
    assert.deepEqual(reponses, [...trio, veille, duJour].sort().map((texte) => ({ texte, n: 4 })));
    // Le lien de relecture n'est pas lié ; un lien neuf du cercle, de Camille, est lié au relecteur, avec son score.
    assert.equal((await base.admin.query("SELECT 1 FROM invitation WHERE sorte = 'relecture' AND lie_le IS NULL")).rowCount, 1);
    const [joueur] = await provisoires();
    const lie = (await base.admin.query<{ cercle: string; score: number; createur: boolean }>(
      `SELECT i.cercle_id AS cercle, i.score_entree AS score, m.createur FROM invitation i JOIN membre m ON m.id = i.invitant_membre_id
        WHERE i.invite_joueur_id = $1`, [joueur])).rows;
    assert.deepEqual(lie.map((l) => [l.cercle, l.createur]), [[cercleUn, true]]);
    assert.equal((await base.admin.query('SELECT 1 FROM defi_en_cours WHERE joueur_id = $1', [joueur])).rowCount, 0);
    // Un renvoi de la même réponse (après une coupure) : déjà répondu, et aucun cercle de plus.
    assert.equal((await repondreEntree(premier, trio[0], 5)).json.erreur, 'deja_repondu');
    assert.deepEqual(await cerclesDeDemonstration(), [cercleUn]);
    // Le défi continue sur ce lien : l'invitant est désormais le vrai membre.
    const etat = (await relecteur(premier, 'GET', '/api/etat')).json.donnees;
    assert.equal(etat.parcours.faits, 1);
    assert.equal(etat.parcours.invitant.pseudo, 'Camille');
    assert.notEqual(etat.parcours.invitant.id, '00000000-0000-0000-0000-000000000000');
  });

  let second = '';
  test('deux ouvertures du lien donnent deux cercles : deux relecteurs ne partagent jamais un cercle', async () => {
    second = await accepter();
    assert.equal((await repondreEntree(second, trio[0])).statut, 200);
    const cercles = await cerclesDeDemonstration();
    assert.equal(cercles.length, 2);
    assert.ok(cercles.includes(cercleUn));
    const [a, b] = await provisoires();
    const cerclesDe = async (j: string | undefined) => (await base.admin.query<{ c: string }>(
      'SELECT cercle_id AS c FROM invitation WHERE invite_joueur_id = $1', [j])).rows.map((l) => l.c);
    assert.notDeepEqual(await cerclesDe(a), await cerclesDe(b));
    // Les membres inventés ne sont pas les mêmes joueurs, et leurs réponses sont tirées d'une autre graine.
    assert.equal((await base.admin.query('SELECT DISTINCT joueur_id FROM demonstration_joueur')).rowCount, 8);
  });

  let compteUn = '';
  test('le relecteur finit son défi, crée son compte avec Apple, entre dans le cercle ; sa manche a des cartes dès le premier jour', async () => {
    compteUn = await compteAvecApple(premier, 'Relecteur-Q7', 'sub.relecteur.un.0001');
    const etat = (await relecteur(compteUn, 'GET', '/api/etat')).json.donnees;
    assert.equal(etat.session, 'compte');
    assert.equal(etat.parcours.etape, 'jeu');
    const voir = (await relecteur(compteUn, 'POST', '/api/cercle/voir', { cercle: cercleUn })).json.donnees;
    assert.deepEqual(voir.membres.map((m: { visage: { pseudo: string } }) => m.visage.pseudo), [...PERSONNAGES.map((p) => p.pseudo), 'Relecteur-Q7']);
    assert.equal(voir.lance, true);
    assert.equal(voir.bandeau, null, 'cinq membres : ni « cercle incomplet », ni « le cercle est lancé »');
    const a = (await relecteur(compteUn, 'GET', '/api/aujourdhui')).json.donnees as Aujourdhui;
    assert.equal(a.etape.type, 'deviner', JSON.stringify(a.etape));
    const ouverte = (await relecteur(compteUn, 'POST', '/api/deviner/ouvrir', { cercle: cercleUn })).json.donnees as Aujourdhui;
    const e = ouverte.etape as Extract<EtapeDeviner, { ouverte: true }>;
    assert.equal(e.ouverte, true);
    assert.equal(e.texteHier.id, veille);
    assert.equal(e.cartes.length, 3, 'trois cartes, tirées des quatre réponses de la veille');
    assert.deepEqual(e.proposes.map((v) => v.pseudo), PERSONNAGES.map((p) => p.pseudo), 'les quatre membres inventés, pas le nouveau venu');
  });

  test('aucune invitation ne part d’un cercle de démonstration : `introuvable`, et l’écran Inviter le sait', async () => {
    const voir = await relecteur(compteUn, 'POST', '/api/inviter/voir', { cercle: cercleUn });
    assert.equal(voir.statut, 200);
    assert.equal(voir.json.donnees.demonstration, true);
    const r = await relecteur(compteUn, 'POST', '/api/inviter', { cercle: cercleUn, accordVersion: '1' });
    assert.deepEqual([r.statut, r.json.erreur], [404, 'introuvable']);
    assert.equal((await base.admin.query("SELECT 1 FROM invitation WHERE cercle_id = $1 AND invite_joueur_id IS NULL AND sorte = 'invite'", [cercleUn])).rowCount, 0);
    // Un vrai cercle : `demonstration` faux, et l'invitation part.
    assert.equal((await famillier(thomas, 'POST', '/api/inviter/voir', { cercle: famille.id })).json.donnees.demonstration, false);
    assert.equal((await famillier(thomas, 'POST', '/api/inviter', { cercle: famille.id, accordVersion: '1' })).statut, 200);
  });

  test('un compte qui ouvre le lien de relecture n’y entre pas (l’arbitrage B n’est pas actif) ; le relecteur y est « déjà membre »', async () => {
    const t = await famillier(thomas, 'POST', '/api/lien', { jeton: jetonDuLien(lienRelecture) });
    assert.deepEqual(t.json.donnees, { etat: 'inconnu' });
    const r = await relecteur(compteUn, 'POST', '/api/lien', { jeton: jetonDuLien(lienRelecture) });
    assert.deepEqual(r.json.donnees, { etat: 'deja_membre', cercle: { id: cercleUn, nom: NOM_DU_CERCLE } });
    // Le défi d'un joueur inscrit, avec ce lien : refusé, rien n'est né.
    const avant = await cerclesDeDemonstration();
    const d = await famillier(thomas, 'POST', '/api/entree/repondre', { texte: trio[0], reponse: null, pari: 3, jeton: jetonDuLien(lienRelecture) });
    assert.equal(d.json.erreur, 'etape_incorrecte');
    assert.deepEqual(await cerclesDeDemonstration(), avant);
  });

  test('rien d’un cercle de démonstration n’entre dans un total ; un vrai joueur, si', async () => {
    const ipad = await compteur('ipad');
    assert.equal((await relecteur(compteUn, 'POST', '/api/compteur', { sorte: 'ipad' })).statut, 200);
    assert.equal((await relecteur(second, 'POST', '/api/compteur', { sorte: 'ipad' })).statut, 200);
    assert.equal(await compteur('ipad'), ipad, 'le relecteur et le joueur provisoire du lien de relecture ne comptent pas');
    assert.equal((await famillier(thomas, 'POST', '/api/compteur', { sorte: 'ipad' })).statut, 200);
    assert.equal(await compteur('ipad'), ipad + 1);
    // Les mesures et les histogrammes, sous le joueur déclaré : le relecteur n'apporte rien.
    const [joueurUn] = (await base.admin.query<{ id: string }>("SELECT joueur_id AS id FROM membre WHERE cercle_id = $1 AND joueur_id NOT IN (SELECT joueur_id FROM demonstration_joueur)", [cercleUn])).rows.map((l) => l.id);
    assert.ok(joueurUn);
    const totaux = async () => (await base.admin.query('SELECT * FROM total_mesure UNION ALL SELECT NULL, NULL, NULL, NULL, nombre FROM histogramme_raison')).rows.length;
    const avant = await totaux();
    await enTransaction(base.module('jeu'), { joueur: joueurUn, instant: MERCREDI_11H }, async (c) => {
      await c.query("SELECT ajouter_mesure('2027-02-14', 'justesse_cartes', 1, 3)");
      await c.query("SELECT ajouter_histogramme('2027-02-14', 3::smallint)");
      await c.query("SELECT ajouter_compteur('message_recu', '2027-02-10')");
    });
    assert.equal(await totaux(), avant);
    assert.equal(await compteur('message_recu'), 0);
  });

  test('rien avant 18h : les réponses inventées au texte du jour ne se lisent qu’après sa fermeture', async () => {
    const [joueurUn] = (await base.admin.query<{ id: string }>("SELECT joueur_id AS id FROM membre WHERE cercle_id = $1 AND joueur_id NOT IN (SELECT joueur_id FROM demonstration_joueur)", [cercleUn])).rows.map((l) => l.id);
    const lues = (instant: Date, texte: string) => enTransaction(base.module('jeu'), { joueur: joueurUn as string, instant }, async (c) =>
      (await c.query('SELECT 1 FROM reponse WHERE texte_id = $1 AND joueur_id <> $2', [texte, joueurUn])).rowCount);
    assert.equal(await lues(instantParis(J, 17, 59), duJour), 0);
    assert.equal(await lues(new Date(fermetureDuJour(J).getTime() - 1000), duJour), 0);
    assert.equal(await lues(fermetureDuJour(J), duJour), 4);
    assert.equal(await lues(instantParis(J, 11, 0), veille), 4, 'le texte de la veille, fermé : lisible pour deviner');
  });

  test('la ligne rouge : rien d’un vrai cercle ne va au relecteur, rien du cercle de démonstration ne va à la famille', async () => {
    assert.equal((await relecteur(compteUn, 'POST', '/api/cercle/voir', { cercle: famille.id })).json.erreur, 'introuvable');
    assert.equal((await famillier(thomas, 'POST', '/api/cercle/voir', { cercle: cercleUn })).json.erreur, 'introuvable');
    assert.equal((await famillier(thomas, 'POST', '/api/inviter/voir', { cercle: cercleUn })).json.erreur, 'introuvable');
    for (const chemin of ['/api/etat', '/api/aujourdhui', '/api/cercles']) await famillier(paul, 'GET', chemin);
    await famillier(paul, 'POST', '/api/cercle/voir', { cercle: famille.id });
    await relecteur(compteUn, 'GET', '/api/cercles');
    const versLaFamille = recuParLaFamille.join('\n');
    for (const mot of [...PERSONNAGES.map((p) => p.pseudo), NOM_DU_CERCLE, cercleUn, 'Relecteur-Q7']) assert.ok(!versLaFamille.includes(mot), mot);
    const versLesRelecteurs = recuParLesRelecteurs.join('\n');
    for (const mot of ['Thomas-D7', 'Paul-Trace7', 'Famille-Trace7', famille.id, 'Trace7']) assert.ok(!versLesRelecteurs.includes(mot), mot);
  });

  test('le module du matin : les seuls membres inventés répondent au texte du jour, une fois ; relancé, rien de plus', async () => {
    const matin = instantParis('2027-02-11', 4, 30);
    const texte = (await enTransaction(base.module('jeu'), {}, (c) => texteDuJour(c, '2027-02-11')))?.id as string;
    const pools = { jeu: base.module('jeu'), menage: base.module('menage') };
    assert.deepEqual(await matinDeLaDemonstration({ pools, cle: CLE_REPONSES_TEST, maintenant: matin }), { reponses: 8, relecteursEffaces: 0 });
    assert.deepEqual(await matinDeLaDemonstration({ pools, cle: CLE_REPONSES_TEST, maintenant: matin }), { reponses: 0, relecteursEffaces: 0 });
    const qui = (await base.admin.query<{ invente: boolean; n: number }>(
      `SELECT (joueur_id IN (SELECT joueur_id FROM demonstration_joueur)) AS invente, count(*)::int AS n FROM reponse WHERE texte_id = $1
        GROUP BY 1`, [texte])).rows;
    assert.deepEqual(qui, [{ invente: true, n: 8 }], 'ni la famille ni le relecteur ne répondent à sa place');
    // Le texte du lendemain n'est pas encore ouvert : rien pour lui.
    const lendemain = (await enTransaction(base.module('jeu'), {}, (c) => texteDuJour(c, '2027-02-12')))?.id as string;
    assert.equal((await base.admin.query('SELECT 1 FROM reponse WHERE texte_id = $1', [lendemain])).rowCount, 0);
  });

  test('« Tout effacer » du relecteur : son cercle et ses membres inventés partent avec lui ; il ne reste rien de lui', async () => {
    const [joueurUn] = (await base.admin.query<{ id: string }>("SELECT joueur_id AS id FROM membre WHERE cercle_id = $1 AND joueur_id NOT IN (SELECT joueur_id FROM demonstration_joueur)", [cercleUn])).rows.map((l) => l.id);
    const inventes = (await base.admin.query<{ id: string }>('SELECT joueur_id AS id FROM demonstration_joueur WHERE cercle_id = $1', [cercleUn])).rows.map((l) => l.id);
    assert.equal(inventes.length, 4);
    const bilan = await toutEffacer(base.module('menage'), joueurUn as string, instantParis('2027-02-11', 10, 0));
    assert.equal(bilan.joueurEfface, true);
    assert.deepEqual(await restesDuJoueur(base.module('menage'), joueurUn as string), []);
    assert.equal((await base.admin.query('SELECT 1 FROM cercle WHERE id = $1', [cercleUn])).rowCount, 0);
    assert.equal((await base.admin.query('SELECT 1 FROM joueur WHERE id = ANY ($1::uuid[])', [inventes])).rowCount, 0);
    assert.equal((await base.admin.query('SELECT 1 FROM reponse WHERE joueur_id = ANY ($1::uuid[])', [inventes])).rowCount, 0);
    assert.equal((await base.admin.query('SELECT 1 FROM demonstration_joueur WHERE cercle_id = $1', [cercleUn])).rowCount, 0);
    assert.equal((await cerclesDeDemonstration()).length, 1, 'le cercle de l’autre relecteur reste');
    // La famille n'a rien perdu.
    assert.equal((await base.admin.query('SELECT 1 FROM membre WHERE cercle_id = $1', [famille.id])).rowCount, 2);
  });

  test('le joueur provisoire qui n’a pas fini son défi part à 7 jours ; son cercle de démonstration part avec lui', async () => {
    await passerLeMenage(base.module('menage'), new Date(MERCREDI_11H.getTime() + 7 * JOUR_MS + 3_600_000));
    assert.deepEqual(await provisoires(), []);
    assert.deepEqual(await cerclesDeDemonstration(), []);
    assert.equal((await base.admin.query('SELECT 1 FROM demonstration_joueur')).rowCount, 0);
    // Le lien de relecture, lui, vaut toujours (30 jours) : il resert.
    assert.equal((await base.admin.query("SELECT 1 FROM invitation WHERE sorte = 'relecture'")).rowCount, 1);
  });

  test('la fusion ne fait jamais entrer un compte existant dans un cercle de démonstration ; le cercle né pour rien part', async () => {
    const huit = new Date(MERCREDI_11H.getTime() + 8 * JOUR_MS);
    s.horloge.regler(huit);
    const troisieme = await accepter();
    assert.equal((await repondreEntree(troisieme, trio[0])).statut, 200);
    const compteTrois = await compteAvecApple(troisieme, 'Relectrice-Q8', 'sub.relecteur.trois.0003');
    const [cercleTrois] = await cerclesDeDemonstration();
    assert.ok(cercleTrois);
    // Le même relecteur, déconnecté (une réinstallation), rouvre le lien : un nouveau défi, un cercle de plus…
    const quatrieme = await accepter();
    assert.equal((await repondreEntree(quatrieme, trio[0])).statut, 200);
    assert.equal((await cerclesDeDemonstration()).length, 2);
    // … puis il se connecte avec le même identifiant d'Apple : son compte le retrouve, sans entrer dans ce cercle neuf.
    const fin = await compteAvecApple(quatrieme, 'Autre-Q8', 'sub.relecteur.trois.0003');
    assert.ok(fin);
    assert.deepEqual(await cerclesDeDemonstration(), [cercleTrois]);
    const sesCercles = (await base.admin.query<{ c: string }>(
      "SELECT m.cercle_id AS c FROM membre m JOIN joueur j ON j.id = m.joueur_id WHERE j.pseudo = 'Relectrice-Q8'")).rows.map((l) => l.c);
    assert.deepEqual(sesCercles, [cercleTrois]);
    assert.equal((await relecteur(compteTrois, 'GET', '/api/etat')).json.donnees.defi, null);
  });

  test('à 30 jours, le module du matin efface le relecteur ; son cercle part ; le lien échu ne s’ouvre plus, puis le ménage l’efface', async () => {
    const [cercleTrois] = await cerclesDeDemonstration();
    const nait = (await base.admin.query<{ nait: Date }>('SELECT nait_le AS nait FROM demonstration_cercle WHERE cercle_id = $1', [cercleTrois])).rows[0]?.nait as Date;
    const pools = { jeu: base.module('jeu'), menage: base.module('menage') };
    const presque = new Date(nait.getTime() + DUREE_DU_RELECTEUR_MS - 3_600_000);
    assert.equal((await matinDeLaDemonstration({ pools, cle: CLE_REPONSES_TEST, maintenant: presque })).relecteursEffaces, 0);
    const trente = new Date(nait.getTime() + DUREE_DU_RELECTEUR_MS + 3_600_000);
    assert.equal((await matinDeLaDemonstration({ pools, cle: CLE_REPONSES_TEST, maintenant: trente })).relecteursEffaces, 1);
    assert.deepEqual(await cerclesDeDemonstration(), []);
    assert.equal((await base.admin.query("SELECT 1 FROM joueur WHERE pseudo = 'Relectrice-Q8'")).rowCount, 0);
    s.horloge.regler(trente);
    assert.deepEqual((await relecteur(null, 'POST', '/api/lien', { jeton: jetonDuLien(lienRelecture) })).json.donnees, { etat: 'expire', invitant: null });
    await passerLeMenage(base.module('menage'), trente);
    assert.deepEqual((await relecteur(null, 'POST', '/api/lien', { jeton: jetonDuLien(lienRelecture) })).json.donnees, { etat: 'inconnu' });
  });

  test('l’outil : un lien neuf, l’effacement de tous les relecteurs à la fin d’une relecture, le retrait des liens', async () => {
    const maintenant = new Date(MERCREDI_11H.getTime() + 40 * JOUR_MS);
    s.horloge.regler(maintenant);
    lienRelecture = await fabriquerLienDeRelecture(base.module('proprietaire'), {
      secret: s.config.secretSession as Buffer, adressePublique: ADRESSE_PUBLIQUE, maintenant,
    });
    // Deux envois de la même première réponse, en même temps (un renvoi pendant le premier) : un seul cercle naît.
    const jeton = await accepter();
    const [a, b] = await Promise.all([repondreEntree(jeton, trio[0]), repondreEntree(jeton, trio[0])]);
    assert.deepEqual([a.statut, b.statut].sort(), [200, 409], `${a.texte} ${b.texte}`);
    assert.equal([a, b].find((x) => x.statut === 409)?.json.erreur, 'deja_repondu');
    assert.equal((await cerclesDeDemonstration()).length, 1);
    assert.equal(await effacerTousLesRelecteurs(base.module('menage'), maintenant), 1);
    assert.deepEqual(await cerclesDeDemonstration(), []);
    assert.equal(await retirerLesLiensDeRelecture(base.module('proprietaire')), 1);
    assert.deepEqual((await relecteur(null, 'POST', '/api/lien', { jeton: jetonDuLien(lienRelecture) })).json.donnees, { etat: 'inconnu' });
    // Le traceur : rien d'un relecteur, ni d'un membre inventé, ne reste dans la base.
    for (const mot of ['Relecteur-Q7', 'Relectrice-Q8', 'Autre-Q8']) {
      assert.equal((await base.admin.query('SELECT 1 FROM joueur WHERE pseudo = $1', [mot])).rowCount, 0, mot);
    }
    assert.equal((await base.admin.query('SELECT 1 FROM joueur WHERE pseudo = ANY ($1::text[])', [PERSONNAGES.map((p) => p.pseudo)])).rowCount, 0);
  });
});

// Le lien, la carte de consentement, le défi des trois textes (travail 2-2 ; CONTRAT.md, 2.2 à 2.4 ;
// src/serveur/routes/entree.ts, src/serveur/accord.ts, outils/lien-createur.ts), sur une base d'essai, par le vrai
// serveur HTTP, avec un lot inventé (`lotInvente`, importé par `importerLot`) :
// - ouvrir un lien n'écrit rien (P-29) ; « Non merci » n'enregistre rien ; la carte de D-061, avec sa version et
//   l'empreinte de son texte exact ; l'accord est enregistré avant toute réponse (P-34) ;
// - le lien se lie à la première réponse ; un autre appareil reçoit ensuite `deja_servi` (P-29) ;
// - la réponse de l'invitant n'existe que dans la réponse du POST, après le pari ; l'ordre ne se contourne pas ;
// - une devinette est juste si elle trouve le bon côté (D-011) ; « 2 sur 3 » ou les surprises (E10) ; le score du défi,
//   seul gardé, sur le lien (ce que lit 2-4) ;
// - le lien de créateur (P-42) ; le défi d'un joueur inscrit, réponses reprises (règle 15) ;
// - les issues d'un lien (inconnu, échu, déjà servi, déjà membre, trois cercles, complet, une entrée en cours) ;
// - aucun refus d'échéance ne repose sur l'absence d'une ligne (Back-end, echeance-ou-menage-backend.md) : sans ménage,
//   à l'échéance + 1 minute, l'ouverture, l'accord et la première réponse sont refusés, rien de l'invitant ni aucune
//   réponse écrite ; à la liaison + 7 jours + 1 minute, la réponse de l'invitant ne se lit plus ;
// - une nouvelle carte redemande l'accord ; le joueur provisoire part à 7 jours (ménage), son lien reste servi ;
// - la ligne rouge du cloisonnement (rien d'un autre cercle, rien d'un autre membre que l'invitant) ; rien avant 18h
//   (ni le texte du jour, ni une réponse du jour, et 18h ne change rien au défi) ; les lectures ne changent rien ;
//   listes fermées.

import assert from 'node:assert/strict';
import { createHash, randomBytes } from 'node:crypto';
import { after, before, describe, test } from 'node:test';
import { lotInvente } from '../../outils/lot-invente.ts';
import { fabriquerLienDeCreateur } from '../../outils/lien-createur.ts';
import { enTransaction } from '../../src/base/connexion.ts';
import { passerLeMenage } from '../../src/base/menage.ts';
import { composerLaCarte, enregistrerLaCarte } from '../../src/serveur/accord.ts';
import { b64url } from '../../src/serveur/crypto.ts';
import { instantParis } from '../../src/serveur/horloge.ts';
import { defiEnCours, empreinteDuLien, finirLeDefi, formeDuBilan, milliemes } from '../../src/serveur/routes/entree.ts';
import { ouvrirSession } from '../../src/serveur/sessions.ts';
import { importerLot, texteDuJour } from '../../src/serveur/textes.ts';
import { commeLeJoueur } from '../../src/serveur/transaction.ts';
import { F } from '../../src/regles/fraction.ts';
import {
  baseDeTest, CLE_REPONSES_TEST, commeJoueur, creerCercle, entrer, inviter, nouveauJoueur, repondre, toutLeContenu,
  type BaseDeTest, type Cercle, type Joueur,
} from './aides.ts';
import { lecturesSansEffet, TABLES_DU_JEU } from './aides-lectures.ts';
import { serveurDeTest, type ServeurDeTest } from './aides-serveur.ts';

const P = '2027-02-08'; // le premier jour du calendrier : le texte du jour existe pendant le test
const MERCREDI_11H = instantParis('2027-02-10', 11, 0);
const RESPONSABLE = 'Prénom Testeur-Q9';
const cles = (o: object) => Object.keys(o).sort();
const hash = (s: string) => createHash('sha256').update(s, 'utf8').digest('hex');

describe('le lien, la carte, le défi (2-2)', () => {
  let base: BaseDeTest;
  let s: ServeurDeTest;
  const J: Record<string, Joueur> = {};
  const sessions = new Map<string, string>();
  let famille: Cercle;
  let amis: Cercle;
  /** Tout ce que le serveur a répondu aux joueurs qui ne sont pas de « Famille » ni d'« Amis » (pour le traceur). */
  const recuParLesEntrants: string[] = [];

  const sessionDe = async (j: Joueur): Promise<string> => {
    const deja = sessions.get(j.id);
    if (deja) return deja;
    const jeton = await enTransaction(base.module('comptes'), {}, (c) =>
      ouvrirSession(c, s.config.secretSession as Buffer, j.id, new Date(MERCREDI_11H.getTime() + 60 * 86_400_000)));
    sessions.set(j.id, jeton);
    return jeton;
  };
  /** Une demande d'un entrant (sans session, ou avec son jeton provisoire) : sa réponse est gardée pour le traceur. */
  const entrant = async (jeton: string | null, methode: 'GET' | 'POST', chemin: string, corps?: unknown) => {
    const r = await s.demande(methode, chemin, { ...(jeton ? { jeton } : {}), ...(corps === undefined ? {} : { corps }) });
    recuParLesEntrants.push(r.texte);
    return r;
  };
  const appel = async (j: Joueur, methode: 'GET' | 'POST', chemin: string, corps?: unknown) =>
    s.demande(methode, chemin, { jeton: await sessionDe(j), ...(corps === undefined ? {} : { corps }) });
  const lienDe = async (j: Joueur, cercle: Cercle): Promise<string> => {
    const r = await appel(j, 'POST', '/api/inviter', { cercle: cercle.id, accordVersion: '1' });
    assert.equal(r.statut, 200, JSON.stringify(r.json));
    return (r.json.donnees.lien as string).split('#lien=')[1] as string;
  };
  /** Accepter la carte d'aujourd'hui avec un lien : le jeton du joueur provisoire. */
  const accepter = async (jeton: string): Promise<string> => {
    const carte = (await entrant(null, 'GET', '/api/accord')).json.donnees;
    const r = await entrant(null, 'POST', '/api/accord', { version: carte.version, empreinte: carte.empreinte, quinzeAnsEtPlus: true, jeton });
    assert.equal(r.statut, 200, JSON.stringify(r.json));
    return r.json.donnees.jeton as string;
  };
  const repondreA = (jeton: string, texte: string, reponse: unknown, pari: number | null, lien: string | null = null) =>
    entrant(jeton, 'POST', '/api/entree/repondre', { texte, reponse, pari, jeton: lien });

  before(async () => {
    base = await baseDeTest('roles');
    const lot = lotInvente({ premierJour: P });
    const r = await importerLot(base.module('proprietaire'), {
      octets: Buffer.from(JSON.stringify(lot)), confirmations: new Set(), premierJour: P, maintenant: MERCREDI_11H, enLigne: false,
    });
    assert.equal(r.issue, 'importe');
    // La carte d'aujourd'hui, rangée comme au démarrage (principal.ts) : la version 1, celle des accords de nouveauJoueur.
    assert.equal(await enregistrerLaCarte(base.module('proprietaire'), composerLaCarte(RESPONSABLE)), 1);
    assert.equal(await enregistrerLaCarte(base.module('proprietaire'), composerLaCarte(RESPONSABLE)), 1, 'relancée : rien ne change');
    s = await serveurDeTest(base, MERCREDI_11H, { CLE_REPONSES: b64url(CLE_REPONSES_TEST), RESPONSABLE });
    for (const [nom, pseudo] of [['thomas', 'Thomas-F9Q'], ['paul', 'Paul-Trace9'], ['lea', 'Lea-A9Q'], ['ines', 'Ines-Trace9'],
      ['hugo', 'Hugo-Q9']] as const) {
      J[nom] = await nouveauJoueur(base, pseudo, pseudo.charAt(0));
    }
    // Les réponses d'entrée de Thomas (Défavorable, Neutre, Très favorable) et de Léa ; celles des autres, neutres.
    const entree: Record<string, [number, number][]> = { thomas: [[2, 1], [3, 0], [5, 2]], lea: [[4, 3], [1, 0], [3, 1]] };
    for (const [nom, j] of Object.entries(J)) {
      const rs = entree[nom] ?? [[3, 1], [3, 1], [3, 1]];
      await commeJoueur(base, j.id, async (c) => {
        for (const [i, t] of ['T01', 'T02', 'T03'].entries()) {
          const [position, raison] = rs[i] as [number, number];
          await repondre(c, j, t, { position: position as 1, raison: raison as 0 }, 'entree');
        }
      }, undefined, MERCREDI_11H);
    }
    famille = await creerCercle(base, J.thomas as Joueur, 'Famille-F9Q');
    await entrer(base, famille, await inviter(base, famille, J.thomas as Joueur), J.paul as Joueur);
    amis = await creerCercle(base, J.lea as Joueur, 'Amis-Trace9');
    await entrer(base, amis, await inviter(base, amis, J.lea as Joueur), J.ines as Joueur);
    // Le texte du jour : Thomas y a répondu ce matin (avant 18h). Rien de lui ne doit sortir vers un entrant.
    const duJour = await enTransaction(base.module('jeu'), {}, (c) => texteDuJour(c, '2027-02-10'));
    assert.ok(duJour);
    await commeJoueur(base, (J.thomas as Joueur).id, (c) => repondre(c, J.thomas as Joueur, duJour.id, { position: 1, raison: 4 }, 'jour'),
      undefined, MERCREDI_11H);
  });
  after(async () => {
    await s?.fin();
    await base?.fin();
  });

  // --- 2.2 et 2.3 : ouvrir le lien, lire la carte --------------------------------------------------------------------

  let lienMarie = '';
  let marie = '';
  test('ouvrir le lien sans session : le premier texte et le visage de l’invitant, rien d’autre ; rien n’est écrit', async () => {
    lienMarie = await lienDe(J.thomas as Joueur, famille);
    const r = await entrant(null, 'POST', '/api/lien', { jeton: lienMarie });
    assert.equal(r.statut, 200);
    const o = r.json.donnees;
    assert.deepEqual(cles(o), ['dejaInscrit', 'etat', 'invitant', 'mode', 'premierTexte', 'reprise']);
    assert.deepEqual([o.etat, o.mode, o.dejaInscrit, o.reprise], ['ouvert', 'invite', false, null]);
    assert.deepEqual(o.invitant, { id: famille.membres.get((J.thomas as Joueur).id), pseudo: 'Thomas-F9Q', rond: 'T' });
    assert.deepEqual(cles(o.premierTexte), ['id', 'lignes', 'raisons', 'titre']);
    assert.equal(o.premierTexte.id, 'T01');
    assert.equal(o.premierTexte.raisons.length, 4);
    assert.deepEqual(cles(o.premierTexte.raisons[0]), ['rang', 'texte']);
    // Ouvrir le lien, lire la carte, puis « Non merci » (rien n'est envoyé) : la base n'a pas bougé (P-29, P-34).
    const statuts = await lecturesSansEffet(s, base, [['POST', '/api/lien', { corps: { jeton: lienMarie } }], ['GET', '/api/accord', {}]]);
    assert.deepEqual(statuts, [200, 200, 200, 200]);
    assert.equal((await base.admin.query("SELECT 1 FROM joueur WHERE etat = 'provisoire'")).rowCount, 0);
  });

  test('la carte : le texte public (juridique.md, 1.1 ; D-075) avec le nom du responsable, sa version, l’empreinte de son texte exact', async () => {
    const r = await entrant(null, 'GET', '/api/accord');
    const c = r.json.donnees;
    assert.deepEqual(cles(c), ['empreinte', 'paragraphes', 'titre', 'version']);
    assert.equal(c.version, '1');
    assert.equal(c.titre, 'Avant ta première réponse');
    assert.equal(c.paragraphes.length, 3);
    assert.match(c.paragraphes[0], /^Tes réponses révèlent tes opinions politiques\. Elles servent au jeu\u00a0: le lendemain/);
    assert.match(c.paragraphes[0], /Elles dessinent aussi ton portrait, que ton cercle verra\.$/);
    assert.equal(c.paragraphes[1], 'Seul ton cercle les voit, et tes trois premières vont aussi aux proches que tu invites. Hors de ton cercle, elles ne serviront qu’à des totaux sans nom. Elles ne sont jamais vendues, ni confiées à une IA. Tu peux tout effacer, quand tu veux.');
    assert.equal(c.paragraphes[2], `Elenchos est publié à titre personnel par ${RESPONSABLE}.`);
    assert.ok(!/\btest/i.test(c.paragraphes.join(' ').split(RESPONSABLE).join('')), 'plus aucun mot du test');
    assert.equal(c.empreinte, hash(JSON.stringify([c.titre, ...c.paragraphes])));
    assert.equal((await base.admin.query<{ e: string }>('SELECT empreinte AS e FROM carte_accord WHERE version = 1')).rows[0]?.e, c.empreinte);
  });

  test('l’accord : refusé si la carte a changé ; sans lien ; puis le joueur provisoire, son accord daté, sa session de 7 jours ; le lien n’est ni lié ni gardé', async () => {
    const carte = (await entrant(null, 'GET', '/api/accord')).json.donnees;
    const envoi = (o: object) => entrant(null, 'POST', '/api/accord', { version: carte.version, empreinte: carte.empreinte, quinzeAnsEtPlus: true, jeton: lienMarie, ...o });
    assert.equal((await envoi({ version: '2' })).json.erreur, 'accord_perime');
    assert.equal((await envoi({ empreinte: 'a'.repeat(64) })).json.erreur, 'accord_perime');
    assert.equal((await envoi({ jeton: null })).json.erreur, 'etape_incorrecte');
    assert.equal((await envoi({ quinzeAnsEtPlus: false })).statut, 400);
    assert.equal((await envoi({ jeton: 'x'.repeat(43) })).json.erreur, 'lien_expire', 'un lien inconnu');
    assert.equal((await base.admin.query('SELECT 1 FROM joueur WHERE etat = $1', ['provisoire'])).rowCount, 0, 'aucun refus n’a rien écrit');
    const r = await envoi({});
    assert.equal(r.statut, 200);
    assert.deepEqual(cles(r.json.donnees), ['jeton']);
    marie = r.json.donnees.jeton;
    assert.match(marie, /^[A-Za-z0-9_-]{43}$/);
    const id = (await base.admin.query<{ id: string; cree: Date }>("SELECT id, cree_le AS cree FROM joueur WHERE etat = 'provisoire'")).rows;
    assert.equal(id.length, 1);
    const accord = (await base.admin.query<{ version: number; donne: Date; quinze: boolean }>(
      'SELECT version, donne_le AS donne, quinze_ans_et_plus AS quinze FROM consentement WHERE joueur_id = $1', [id[0]?.id])).rows;
    assert.deepEqual(accord, [{ version: 1, donne: MERCREDI_11H, quinze: true }]);
    const session = (await base.admin.query<{ fin: Date }>('SELECT expire_le AS fin FROM session WHERE joueur_id = $1', [id[0]?.id])).rows[0];
    assert.equal(session?.fin.getTime(), MERCREDI_11H.getTime() + 7 * 86_400_000);
    // Le défi en cours : l'empreinte du jeton, jamais le jeton ; le lien n'est pas lié (P-29).
    const h = empreinteDuLien(s.config.secretSession as Buffer, lienMarie);
    assert.deepEqual((await base.admin.query('SELECT empreinte_jeton AS e, faits FROM defi_en_cours WHERE joueur_id = $1', [id[0]?.id])).rows,
      [{ e: h, faits: 0 }]);
    assert.equal((await base.admin.query('SELECT lie_le FROM invitation WHERE empreinte_jeton = $1', [h])).rows[0]?.lie_le, null);
    assert.ok(!(await toutLeContenu(base, TABLES_DU_JEU)).includes(lienMarie), 'le jeton n’est gardé nulle part');
    // L'état : le défi de Thomas, aucun texte fait.
    const etat = await entrant(marie, 'GET', '/api/etat');
    assert.deepEqual([etat.json.donnees.session, etat.json.donnees.accordAJour, etat.json.donnees.parcours], ['provisoire', true,
      { etape: 'entree', mode: 'invite', invitant: { id: famille.membres.get((J.thomas as Joueur).id), pseudo: 'Thomas-F9Q', rond: 'T' }, faits: 0 }]);
    // Un second accord avec cette session, et le même lien : refusé, rien de neuf.
    assert.equal((await entrant(marie, 'POST', '/api/accord', { version: '1', empreinte: carte.empreinte, quinzeAnsEtPlus: true, jeton: lienMarie })).json.erreur,
      'etape_incorrecte');
  });

  // --- 2.4 : le défi ----------------------------------------------------------------------------------------------

  let zoe = '';
  test('P-29 : un second appareil accepte la carte avant la première réponse ; le lien se lie au premier qui répond, l’autre reçoit deja_servi', async () => {
    zoe = await accepter(lienMarie);
    const texte = await entrant(marie, 'GET', '/api/entree');
    assert.deepEqual(cles(texte.json.donnees), ['etat', 'invitant', 'mode', 'rang', 'reprise', 'texte']);
    assert.deepEqual([texte.json.donnees.etat, texte.json.donnees.rang, texte.json.donnees.texte.id, texte.json.donnees.reprise], ['texte', 1, 'T01', null]);
    // L'ordre ne se contourne pas : ni le deuxième texte avant le premier, ni un pari sans réponse.
    assert.equal((await repondreA(marie, 'T02', { position: 3, raison: 1 }, 3)).json.erreur, 'etape_incorrecte');
    assert.equal((await repondreA(marie, 'T01', null, 3)).json.erreur, 'etape_incorrecte');
    assert.equal((await repondreA(marie, 'T01', { position: 3, raison: 1 }, null)).json.erreur, 'etape_incorrecte', 'un invité parie');
    assert.equal((await repondreA(marie, 'T01', { position: 3, raison: 1 }, 3, lienMarie)).json.erreur, 'etape_incorrecte', 'pas de jeton en provisoire');
    assert.equal((await base.admin.query("SELECT 1 FROM reponse r JOIN joueur j ON j.id = r.joueur_id WHERE j.etat = 'provisoire'")).rowCount, 0,
      'aucun refus n’a rien enregistré');
    // Marie répond Favorable, et parie Défavorable pour Thomas (il a répondu Défavorable) : juste, sur le côté.
    const r = await repondreA(marie, 'T01', { position: 4, raison: 2 }, 1);
    assert.equal(r.statut, 200, JSON.stringify(r.json));
    const rv = r.json.donnees;
    assert.deepEqual(cles(rv), ['auteurTexte', 'pari', 'rang', 'reponseInvitant', 'taRaison', 'vote']);
    assert.deepEqual(rv.pari, { position: 1, verdict: 'juste' });
    assert.equal(rv.reponseInvitant.position, 2);
    assert.deepEqual(cles(rv.reponseInvitant.raison), ['rang', 'texte']);
    assert.equal(rv.reponseInvitant.raison.rang, 1);
    assert.deepEqual(cles(rv.vote), ['ligne', 'titre']);
    assert.match(rv.auteurTexte, /^Proposé par /);
    assert.match(rv.taRaison, /^Ta raison, «\s.+\s», était l’argument d/);
    // Le lien est lié à Marie, son score naît sur le lien (1 juste), le défi en cours de son accord n'a plus d'objet.
    const h = empreinteDuLien(s.config.secretSession as Buffer, lienMarie);
    const lien = (await base.admin.query<{ invite: string; score: number }>(
      'SELECT invite_joueur_id AS invite, score_entree AS score FROM invitation WHERE empreinte_jeton = $1', [h])).rows[0];
    const idMarie = (await base.admin.query<{ id: string }>('SELECT joueur_id AS id FROM reponse WHERE texte_id = $1 AND moment = $2 AND joueur_id <> ALL ($3)',
      ['T01', 'entree', Object.values(J).map((j) => j.id)])).rows[0]?.id;
    assert.deepEqual(lien, { invite: idMarie, score: 1 });
    assert.equal((await base.admin.query('SELECT 1 FROM defi_en_cours WHERE joueur_id = $1', [idMarie])).rowCount, 0);
    // Un renvoi : déjà répondu, rien ne change. L'autre appareil : le lien a servi.
    assert.equal((await repondreA(marie, 'T01', { position: 4, raison: 2 }, 1)).json.erreur, 'deja_repondu');
    assert.equal((await repondreA(zoe, 'T01', { position: 2, raison: 'aucune' }, 3)).json.erreur, 'lien_deja_servi');
    assert.equal((await entrant(null, 'POST', '/api/lien', { jeton: lienMarie })).json.donnees.etat, 'deja_servi');
    assert.deepEqual((await entrant(null, 'POST', '/api/lien', { jeton: lienMarie })).json.donnees, { etat: 'deja_servi', invitant: 'Thomas-F9Q' });
    const carte = (await entrant(null, 'GET', '/api/accord')).json.donnees;
    assert.equal((await entrant(null, 'POST', '/api/accord', { version: carte.version, empreinte: carte.empreinte, quinzeAnsEtPlus: true, jeton: lienMarie })).json.erreur,
      'lien_deja_servi');
    assert.equal((await entrant(zoe, 'GET', '/api/etat')).json.donnees.parcours.etape, 'dehors', 'son lien a servi à un autre');
    // La réponse de Thomas n'est sortie que dans la réponse au POST : GET /api/entree ne la porte jamais.
    const suivant = await entrant(marie, 'GET', '/api/entree');
    assert.deepEqual([suivant.json.donnees.rang, suivant.json.donnees.texte.id], [2, 'T02']);
    assert.ok(!JSON.stringify(suivant.json).includes('reponseInvitant'));
  });

  test('D-011 et E10 : juste au bon côté ; les deux textes suivants ; le bilan « 2 sur 3 » ; le score du défi, seul gardé', async () => {
    // T02 : Thomas, Neutre. Marie parie Favorable : faux. T03 : Thomas, Très favorable ; Marie parie Favorable : juste.
    const r2 = await repondreA(marie, 'T02', { position: 1, raison: 'aucune' }, 4);
    assert.deepEqual(r2.json.donnees.pari, { position: 4, verdict: 'faux' });
    assert.equal(r2.json.donnees.taRaison, null, '« aucune » : pas de phrase');
    assert.deepEqual(r2.json.donnees.reponseInvitant, { position: 3, raison: 'aucune' });
    const r3 = await repondreA(marie, 'T03', { position: 3, raison: 4 }, 4);
    assert.deepEqual(r3.json.donnees.pari, { position: 4, verdict: 'juste' });
    assert.equal((await entrant(marie, 'GET', '/api/etat')).json.donnees.parcours.etape, 'entree_finie');
    assert.deepEqual((await entrant(marie, 'GET', '/api/entree')).json.donnees, { etat: 'finie' });
    const b = (await entrant(marie, 'GET', '/api/entree/bilan')).json.donnees;
    assert.deepEqual(cles(b), ['autre', 'barre', 'curseurs', 'forme', 'mode', 'surprises', 'trouves']);
    assert.deepEqual([b.mode, b.forme, b.trouves, b.surprises], ['invite', 'score', 2, 1]);
    assert.equal(b.autre.pseudo, 'Thomas-F9Q');
    assert.deepEqual(b.barre, { crans: 3, total: 60 });
    // Les trois tensions des textes d'entrée (S, EM, SR), encore floues ; des millièmes entiers.
    assert.deepEqual(b.curseurs.map((c: { tension: string }) => c.tension).sort(), ['EM', 'S', 'SR']);
    for (const c of b.curseurs) {
      assert.deepEqual(cles(c), ['centre', 'largeur', 'net', 'tension']);
      assert.equal(c.net, false);
      assert.ok(Number.isInteger(c.centre) && Number.isInteger(c.largeur) && c.centre >= 0 && c.centre <= 1000);
    }
    const h = empreinteDuLien(s.config.secretSession as Buffer, lienMarie);
    assert.equal((await base.admin.query<{ s: number }>('SELECT score_entree AS s FROM invitation WHERE empreinte_jeton = $1', [h])).rows[0]?.s, 2);
    // Après la fin : plus rien à répondre.
    assert.equal((await repondreA(marie, 'T03', { position: 3, raison: 4 }, 4)).json.erreur, 'deja_repondu');
    // Les lectures du défi ne changent rien.
    await lecturesSansEffet(s, base, [['GET', '/api/entree', { jeton: marie }], ['GET', '/api/entree/bilan', { jeton: marie }],
      ['GET', '/api/etat', { jeton: marie }]]);
  });

  test('E10 : à 0 ou 1 trouvée, les surprises ; la forme vient du moteur', async () => {
    assert.deepEqual(formeDuBilan(0), { forme: 'surprises', trouves: 0, surprises: 3 });
    assert.deepEqual(formeDuBilan(1), { forme: 'surprises', trouves: 1, surprises: 2 });
    assert.deepEqual(formeDuBilan(3), { forme: 'score', trouves: 3, surprises: 0 });
    const jeton = await accepter(await lienDe(J.thomas as Joueur, famille));
    for (const [t, pari] of [['T01', 5], ['T02', 1], ['T03', 1]] as const) {
      assert.equal((await repondreA(jeton, t, { position: 3, raison: 'aucune' }, pari)).json.donnees.pari.verdict, 'faux');
    }
    const b = (await entrant(jeton, 'GET', '/api/entree/bilan')).json.donnees;
    assert.deepEqual([b.forme, b.trouves, b.surprises], ['surprises', 0, 3]);
    assert.equal(milliemes(F(1, 2)), 500);
    assert.equal(milliemes(F(2, 3)), 667);
    assert.equal(milliemes(F(1, 2000)), 1, 'la moitié vers le haut');
  });

  // --- Le lien de créateur ---------------------------------------------------------------------------------------------

  test('le lien de créateur (P-42) : son seul hachage en base ; le défi sans pari ; le bilan du créateur', async () => {
    const lien = await fabriquerLienDeCreateur(base.module('proprietaire'), { secret: s.config.secretSession as Buffer, adressePublique: s.config.adressePublique, maintenant: MERCREDI_11H });
    assert.match(lien, /^https:\/\/elenchos\.exemple\.invalid\/invitation#lien=[A-Za-z0-9_-]{43}$/);
    const jeton = lien.split('#lien=')[1] as string;
    const h = empreinteDuLien(s.config.secretSession as Buffer, jeton);
    const ligne = (await base.admin.query<{ sorte: string; fin: Date; cercle: string | null }>(
      'SELECT sorte, expire_le AS fin, cercle_id AS cercle FROM invitation WHERE empreinte_jeton = $1', [h])).rows;
    assert.deepEqual(ligne, [{ sorte: 'createur', fin: new Date(MERCREDI_11H.getTime() + 7 * 86_400_000), cercle: null }]);
    assert.ok(!(await toutLeContenu(base, TABLES_DU_JEU)).includes(jeton));
    const o = (await entrant(null, 'POST', '/api/lien', { jeton })).json.donnees;
    assert.deepEqual([o.etat, o.mode, o.invitant, o.dejaInscrit, o.premierTexte.id], ['ouvert', 'createur', null, false, 'T01']);
    const createur = await accepter(jeton);
    assert.deepEqual((await entrant(createur, 'GET', '/api/etat')).json.donnees.parcours, { etape: 'entree', mode: 'createur', invitant: null, faits: 0 });
    assert.equal((await repondreA(createur, 'T01', { position: 5, raison: 1 }, 3)).json.erreur, 'etape_incorrecte', 'un créateur ne parie pas');
    for (const t of ['T01', 'T02', 'T03']) {
      const r = (await repondreA(createur, t, { position: 5, raison: 1 }, null)).json.donnees;
      assert.deepEqual([r.pari, r.reponseInvitant], [null, null]);
    }
    assert.deepEqual((await entrant(createur, 'GET', '/api/etat')).json.donnees.parcours, { etape: 'entree_finie', mode: 'createur' });
    const b = (await entrant(createur, 'GET', '/api/entree/bilan')).json.donnees;
    assert.deepEqual(cles(b), ['barre', 'curseurs', 'mode']);
    assert.equal(b.mode, 'createur');
    const lie = (await base.admin.query<{ lie: boolean; score: number | null }>(
      'SELECT lie_le IS NOT NULL AS lie, score_entree AS score FROM invitation WHERE empreinte_jeton = $1', [h])).rows[0];
    assert.deepEqual(lie, { lie: true, score: null });
  });

  // --- Le défi d'un joueur inscrit (règle 15) ------------------------------------------------------------------------

  test('un joueur inscrit relève le défi d’« Famille » : ni carte ni compte, ses réponses reprises, le jeton à la première réponse', async () => {
    const lea = J.lea as Joueur;
    const lien = await lienDe(J.thomas as Joueur, famille);
    const o = (await appel(lea, 'POST', '/api/lien', { jeton: lien })).json.donnees;
    assert.deepEqual([o.etat, o.mode, o.dejaInscrit], ['ouvert', 'invite', true]);
    assert.equal(o.reprise.position, 4, 'sa réponse au premier texte, reprise');
    assert.deepEqual(cles(o.reprise.raison), ['rang', 'texte']);
    // Sans jeton, rien à répondre ; une réponse nouvelle là où la sienne existe : refusée, et rien n'est lié.
    assert.equal((await appel(lea, 'POST', '/api/entree/repondre', { texte: 'T01', reponse: null, pari: 4, jeton: null })).json.erreur, 'etape_incorrecte');
    assert.equal((await appel(lea, 'POST', '/api/entree/repondre', { texte: 'T01', reponse: { position: 1, raison: 1 }, pari: 4, jeton: lien })).json.erreur, 'deja_repondu');
    const h = empreinteDuLien(s.config.secretSession as Buffer, lien);
    assert.equal((await base.admin.query('SELECT lie_le FROM invitation WHERE empreinte_jeton = $1', [h])).rows[0]?.lie_le, null, 'le refus n’a rien lié');
    assert.equal((await appel(lea, 'GET', '/api/entree')).json.erreur, 'etape_incorrecte', 'pas encore de défi');
    // Thomas a répondu Défavorable au T01 ; Léa parie Défavorable : juste.
    const r = await appel(lea, 'POST', '/api/entree/repondre', { texte: 'T01', reponse: null, pari: 2, jeton: lien });
    assert.equal(r.statut, 200, JSON.stringify(r.json));
    assert.deepEqual(r.json.donnees.pari, { position: 2, verdict: 'juste' });
    assert.match(r.json.donnees.taRaison, /^Ta raison/, 'la raison reprise');
    const etat = (await appel(lea, 'GET', '/api/etat')).json.donnees;
    assert.deepEqual(etat.parcours, { etape: 'jeu' }, 'ses cercles restent ouverts');
    const e2 = (await appel(lea, 'GET', '/api/entree')).json.donnees;
    assert.deepEqual([e2.rang, e2.texte.id, e2.reprise.position], [2, 'T02', 1]);
    // Un autre lien pendant ce défi : l'entrée en cours se reprend.
    assert.deepEqual((await appel(lea, 'POST', '/api/lien', { jeton: await lienDe(J.thomas as Joueur, famille) })).json.donnees, { etat: 'entree_en_cours' });
    assert.equal((await appel(lea, 'POST', '/api/entree/repondre', { texte: 'T02', reponse: null, pari: 3, jeton: null })).statut, 200);
    assert.equal((await appel(lea, 'POST', '/api/entree/repondre', { texte: 'T03', reponse: null, pari: 1, jeton: null })).json.donnees.pari.verdict, 'faux');
    assert.deepEqual((await appel(lea, 'GET', '/api/entree')).json.donnees, { etat: 'finie' });
    const b = (await appel(lea, 'GET', '/api/entree/bilan')).json.donnees;
    assert.deepEqual([b.mode, b.forme, b.trouves, b.surprises], ['invite', 'score', 2, 1]);
    assert.deepEqual(b.barre, { crans: 3, total: 60 }, 'sa barre n’a pas avancé : ses trois réponses étaient reprises');
    assert.equal((await base.admin.query('SELECT 1 FROM reponse WHERE joueur_id = $1', [lea.id])).rowCount, 3, 'aucune réponse comptée deux fois');
    // Le défi en cours, pour 2-3 (`Etat.defi`), puis fini à Rejoindre.
    const ctx = { maintenant: MERCREDI_11H, session: { id: 's', joueur: lea.id, etat: 'compte' as const, expireLe: new Date(MERCREDI_11H.getTime() + 86_400_000) }, lecture: true };
    const defi = await commeLeJoueur(base.module('jeu'), ctx, (c) => defiEnCours(c, ctx));
    assert.deepEqual(defi, { invitant: { id: famille.membres.get((J.thomas as Joueur).id), pseudo: 'Thomas-F9Q', rond: 'T' }, faits: 3 });
    assert.equal((await base.admin.query<{ s: number }>('SELECT score_entree AS s FROM invitation WHERE empreinte_jeton = $1', [h])).rows[0]?.s, 2);
    await commeLeJoueur(base.module('jeu'), { ...ctx, lecture: false }, (c) => finirLeDefi(c, lea.id));
    assert.equal(await commeLeJoueur(base.module('jeu'), ctx, (c) => defiEnCours(c, ctx)), null);
  });

  // --- Les issues d'un lien -------------------------------------------------------------------------------------------

  test('les issues d’un lien : inconnu, déjà membre, trois cercles, complet, échu', async () => {
    assert.deepEqual((await entrant(null, 'POST', '/api/lien', { jeton: b64url(randomBytes(32)) })).json.donnees, { etat: 'inconnu' });
    assert.deepEqual((await entrant(null, 'POST', '/api/lien', { jeton: 'court' })).json.donnees, { etat: 'inconnu' });
    assert.equal((await entrant(null, 'POST', '/api/lien', { jeton: 3 })).statut, 400);
    // Thomas touche, pour voir, le lien qu'il vient d'envoyer.
    const lien = await lienDe(J.thomas as Joueur, famille);
    assert.deepEqual((await appel(J.thomas as Joueur, 'POST', '/api/lien', { jeton: lien })).json.donnees,
      { etat: 'deja_membre', cercle: { id: famille.id, nom: 'Famille-F9Q' } });
    // Hugo a déjà trois cercles.
    const hugo = J.hugo as Joueur;
    for (const n of ['Un', 'Deux', 'Trois']) await creerCercle(base, hugo, `${n}-Q9`);
    assert.deepEqual((await appel(hugo, 'POST', '/api/lien', { jeton: lien })).json.donnees, { etat: 'trois_cercles' });
    // Un cercle de dix membres.
    const plein = await creerCercle(base, J.paul as Joueur, 'Plein-Q9');
    let lienPlein = '';
    for (let i = 0; i < 9; i++) {
      if (i === 8) lienPlein = await lienDe(J.paul as Joueur, plein); // envoyé à neuf ; le dixième entre ensuite
      await entrer(base, plein, await inviter(base, plein, J.paul as Joueur), await nouveauJoueur(base, `Membre${i}-Q9`, String.fromCharCode(65 + i)));
    }
    assert.deepEqual((await entrant(null, 'POST', '/api/lien', { jeton: lienPlein })).json.donnees, { etat: 'complet', invitant: 'Paul-Trace9' });
    // Échu : sept jours plus tard, sans avoir servi (avec son invitant), y compris à l'accord.
    s.horloge.regler(new Date(MERCREDI_11H.getTime() + 7 * 86_400_000 + 60_000));
    try {
      assert.deepEqual((await entrant(null, 'POST', '/api/lien', { jeton: lienPlein })).json.donnees, { etat: 'expire', invitant: 'Paul-Trace9' });
      const carte = (await entrant(null, 'GET', '/api/accord')).json.donnees;
      assert.equal((await entrant(null, 'POST', '/api/accord', { version: carte.version, empreinte: carte.empreinte, quinzeAnsEtPlus: true, jeton: lienPlein })).json.erreur, 'lien_expire');
    } finally {
      s.horloge.regler(MERCREDI_11H);
    }
  });

  // Back-end (echeance-ou-menage-backend.md) : chaque échéance se refuse par une comparaison d'heure, jamais parce que le
  // ménage a effacé la ligne. Ici, le ménage ne passe jamais, et les lignes sont encore là quand le refus tombe.
  test('aucun refus d’échéance ne repose sur l’absence d’une ligne : sans ménage, à l’échéance + 1 minute, le lien jamais servi rend `expire`, l’accord `lien_expire`, et la première réponse après un accord d’avant `lien_expire`, sans rien de l’invitant ni ligne écrite ; à la liaison + 7 jours + 1 minute, la réponse de l’invitant ne se lit plus', async () => {
    const thomas = J.thomas as Joueur;
    const jamais = await lienDe(thomas, famille);
    const accepte = await lienDe(thomas, famille);
    const empreintes = [jamais, accepte].map((x) => empreinteDuLien(s.config.secretSession as Buffer, x));
    const lignes = async () => (await base.admin.query<{ n: number }>('SELECT count(*)::int AS n FROM invitation WHERE empreinte_jeton = ANY ($1)', [empreintes])).rows[0]?.n;
    const echeance = (await base.admin.query<{ fin: Date }>('SELECT expire_le AS fin FROM invitation WHERE empreinte_jeton = $1', [empreintes[0]])).rows[0]?.fin as Date;
    assert.equal(echeance.getTime(), MERCREDI_11H.getTime() + 7 * 86_400_000, 'un lien vaut 7 jours');
    const reponses = async () => (await base.admin.query<{ n: number }>('SELECT count(*)::int AS n FROM reponse')).rows[0]?.n;
    const provisoires = async () => (await base.admin.query<{ id: string }>("SELECT id FROM joueur WHERE etat = 'provisoire'")).rows.map((x) => x.id);
    const deja = new Set(await provisoires());
    try {
      // Une minute avant l'échéance : Nora accepte la carte avec le second lien, sans répondre.
      s.horloge.regler(new Date(echeance.getTime() - 60_000));
      const nora = await accepter(accepte);
      // Une minute après : les deux lignes sont toujours là, et pourtant tout est refusé.
      s.horloge.regler(new Date(echeance.getTime() + 60_000));
      assert.equal(await lignes(), 2, 'aucun ménage : les deux liens sont encore en base');
      assert.deepEqual((await entrant(null, 'POST', '/api/lien', { jeton: jamais })).json.donnees, { etat: 'expire', invitant: 'Thomas-F9Q' });
      const carte = (await entrant(null, 'GET', '/api/accord')).json.donnees;
      assert.equal((await entrant(null, 'POST', '/api/accord', { version: carte.version, empreinte: carte.empreinte, quinzeAnsEtPlus: true, jeton: jamais })).json.erreur, 'lien_expire');
      const avant = await reponses();
      const r = await repondreA(nora, 'T01', { position: 2, raison: 1 }, 2);
      assert.equal(r.json.erreur, 'lien_expire', r.texte);
      assert.ok(!r.texte.includes('reponseInvitant') && !r.texte.includes('Thomas-F9Q'), `rien de l’invitant : ${r.texte}`);
      assert.equal(await reponses(), avant, 'aucune ligne écrite dans `reponse`');
      assert.equal(await lignes(), 2);
      // Le lien de Marie, lié à MERCREDI_11H : la base ne lui montre les réponses de Thomas que 7 jours après la liaison.
      const marieId = (await base.admin.query<{ id: string; lie: Date }>('SELECT invite_joueur_id AS id, lie_le AS lie FROM invitation WHERE empreinte_jeton = $1',
        [empreinteDuLien(s.config.secretSession as Buffer, lienMarie)])).rows[0];
      assert.ok(marieId?.id && marieId.lie);
      const lit = (instant: Date) => commeJoueur(base, marieId.id, async (c) =>
        (await c.query('SELECT texte_id FROM reponse WHERE joueur_id = $1', [thomas.id])).rowCount ?? 0, undefined, instant);
      const fin = marieId.lie.getTime() + 7 * 86_400_000;
      assert.ok(await lit(new Date(fin - 60_000)) > 0, 'une minute avant, Marie lit encore les réponses de son défi');
      assert.equal(await lit(new Date(fin + 60_000)), 0, 'une minute après, plus rien');
      assert.equal((await base.admin.query('SELECT 1 FROM invitation WHERE empreinte_jeton = $1', [empreinteDuLien(s.config.secretSession as Buffer, lienMarie)])).rowCount, 1,
        'le lien servi est toujours en base');
    } finally {
      s.horloge.regler(MERCREDI_11H);
      // Nora, entrée un jour plus tard que les autres, ne partirait pas au ménage du test suivant (8 jours) : elle s'en va.
      const nouveaux = (await provisoires()).filter((x) => !deja.has(x));
      await base.admin.query('DELETE FROM joueur WHERE id = ANY ($1::uuid[])', [nouveaux]);
    }
  });

  // --- Les lignes rouges -------------------------------------------------------------------------------------------------

  test('cloisonnement : un membre d’un autre cercle ne reçoit rien ; aucun entrant ne reçoit rien d’un autre membre que son invitant', async () => {
    const lea = J.lea as Joueur;
    // Léa, d'« Amis », sans défi : ni texte, ni bilan.
    assert.equal((await appel(lea, 'GET', '/api/entree/bilan')).json.erreur, 'etape_incorrecte');
    assert.equal((await appel(lea, 'POST', '/api/entree/repondre', { texte: 'T01', reponse: null, pari: 3, jeton: null })).json.erreur, 'etape_incorrecte');
    assert.equal((await s.demande('GET', '/api/entree')).json.erreur, 'non_connecte');
    assert.equal((await s.demande('GET', '/api/entree/bilan')).json.erreur, 'non_connecte');
    // Le traceur : rien d'« Amis » (son nom, Inès), ni Paul, autre membre de « Famille », ni le texte du jour, dans tout ce
    // que les entrants ont reçu.
    const tout = recuParLesEntrants.join('\n');
    assert.ok(recuParLesEntrants.length > 30);
    const duJour = await enTransaction(base.module('jeu'), {}, (c) => texteDuJour(c, '2027-02-10'));
    for (const secret of ['Amis-Trace9', 'Ines-Trace9', 'Paul-Trace9', amis.id, (J.ines as Joueur).id, (J.paul as Joueur).id,
      famille.membres.get((J.paul as Joueur).id) as string, duJour?.id as string, duJour?.titre as string]) {
      if (secret === 'Paul-Trace9') {
        // Paul n'apparaît qu'en invitant du lien de son cercle plein, à qui l'ouvre (N15) : jamais comme membre d'un défi.
        assert.ok(!tout.replaceAll('"invitant":"Paul-Trace9"', '').includes(secret), secret);
        continue;
      }
      assert.ok(!tout.includes(secret), `un entrant a reçu ${secret}`);
    }
  });

  test('rien avant 18h : 18h ne change rien au défi, et rien du texte du jour ne sort', async () => {
    const lien = await lienDe(J.thomas as Joueur, famille);
    const avant = instantParis('2027-02-10', 17, 59);
    s.horloge.regler(new Date(avant.getTime() + 59_000));
    try {
      const jeton = await accepter(lien);
      const r1 = await repondreA(jeton, 'T01', { position: 2, raison: 1 }, 2);
      s.horloge.regler(instantParis('2027-02-10', 18, 0));
      const r2 = await repondreA(jeton, 'T02', { position: 2, raison: 1 }, 3);
      assert.deepEqual([r1.statut, r2.statut, r1.json.donnees.pari.verdict, r2.json.donnees.pari.verdict], [200, 200, 'juste', 'juste']);
      assert.deepEqual(cles(r1.json.donnees), cles(r2.json.donnees));
      const duJour = await enTransaction(base.module('jeu'), {}, (c) => texteDuJour(c, '2027-02-10'));
      for (const r of [r1, r2, await entrant(jeton, 'GET', '/api/entree')]) assert.ok(!r.texte.includes(duJour?.titre as string));
    } finally {
      s.horloge.regler(MERCREDI_11H);
    }
  });

  // --- Une nouvelle carte ; le ménage -----------------------------------------------------------------------------

  test('une nouvelle carte redemande l’accord avant la réponse suivante (P-34) ; le nouvel accord d’une session ne demande pas de lien', async () => {
    const lien = await lienDe(J.thomas as Joueur, famille);
    const nina = await accepter(lien);
    assert.equal((await repondreA(nina, 'T01', { position: 3, raison: 1 }, 3)).statut, 200);
    // Le responsable change : une version nouvelle, rangée au démarrage du serveur qui la sert.
    const autre = 'Autre Nom-Q9';
    assert.equal(await enregistrerLaCarte(base.module('proprietaire'), composerLaCarte(autre)), 2);
    const s2 = await serveurDeTest(base, MERCREDI_11H, {
      CLE_REPONSES: b64url(CLE_REPONSES_TEST), RESPONSABLE: autre, SECRET_SESSION: b64url(s.config.secretSession as Buffer),
    });
    try {
      assert.equal((await s.demande('GET', '/api/accord')).statut, 500, 'l’ancienne carte n’est plus servie');
      const etat = (await s2.demande('GET', '/api/etat', { jeton: nina })).json.donnees;
      assert.deepEqual([etat.accordAJour, etat.parcours.faits], [false, 1]);
      const corps = { texte: 'T02', reponse: { position: 3, raison: 1 }, pari: 3, jeton: null };
      assert.equal((await s2.demande('POST', '/api/entree/repondre', { jeton: nina, corps })).json.erreur, 'accord_requis');
      const carte = (await s2.demande('GET', '/api/accord')).json.donnees;
      assert.equal(carte.version, '2');
      assert.ok(carte.paragraphes[2].includes(autre));
      const a = await s2.demande('POST', '/api/accord', { jeton: nina, corps: { version: '2', empreinte: carte.empreinte, quinzeAnsEtPlus: true, jeton: null } });
      assert.deepEqual(a.json.donnees, { jeton: null });
      assert.equal((await s2.demande('POST', '/api/entree/repondre', { jeton: nina, corps })).statut, 200);
    } finally {
      await s2.fin();
    }
  });

  test('le bilan d’un joueur provisoire, passé 7 jours : sa session ne dure pas plus que la lecture de son lien ; il ne lit plus rien, et le score attend le ménage (huitième tour ; Juridique, la phrase de la 2.4)', async () => {
    // Marie a accepté la carte et répondu au premier texte à MERCREDI_11H : sa session et la lecture de son lien lié
    // finissent au même instant, 7 jours plus tard. En vrai, l'accord précède la première réponse, qui lie le lien : la
    // session finit avant. Passé ce terme, seul le fichier de l'invité donnerait le score (CONTRAT, 2.4) : un joueur
    // provisoire n'en a pas, et ne lit plus rien. Une session plus longue ne lirait pas davantage : la base ne montre le
    // lien lié que 7 jours (contre-épreuve du huitième tour : `etape_incorrecte`).
    const h = empreinteDuLien(s.config.secretSession as Buffer, lienMarie);
    const SEPT_JOURS = 7 * 86_400_000;
    s.horloge.regler(new Date(MERCREDI_11H.getTime() + SEPT_JOURS - 1));
    try {
      const b = await entrant(marie, 'GET', '/api/entree/bilan');
      assert.equal(b.statut, 200, b.texte);
      assert.equal(b.json.donnees.trouves, 2, 'à la milliseconde d’avant, le bilan est là');
      s.horloge.regler(new Date(MERCREDI_11H.getTime() + SEPT_JOURS));
      const apres = await entrant(marie, 'GET', '/api/entree/bilan');
      assert.equal(apres.json.erreur, 'non_connecte', 'à l’instant exact, sa session est finie');
      assert.equal((await entrant(marie, 'GET', '/api/etat')).json.donnees.session, 'aucune');
    } finally {
      s.horloge.regler(MERCREDI_11H);
    }
    assert.equal((await base.admin.query<{ s: number }>('SELECT score_entree AS s FROM invitation WHERE empreinte_jeton = $1', [h])).rows[0]?.s, 2,
      'le score attend le ménage');
  });

  test('le joueur provisoire part à 7 jours (ménage) ; son lien reste servi, et ne s’ouvre pas à un autre', async () => {
    const h = empreinteDuLien(s.config.secretSession as Buffer, lienMarie);
    const avant = (await base.admin.query("SELECT count(*)::int AS n FROM joueur WHERE etat = 'provisoire'")).rows[0]?.n as number;
    assert.ok(avant >= 4);
    await passerLeMenage(base.module('menage'), new Date(MERCREDI_11H.getTime() + 8 * 86_400_000));
    assert.equal((await base.admin.query("SELECT 1 FROM joueur WHERE etat = 'provisoire'")).rowCount, 0);
    assert.equal((await base.admin.query('SELECT 1 FROM defi_en_cours d JOIN joueur j ON j.id = d.joueur_id WHERE j.etat = $1', ['provisoire'])).rowCount, 0);
    const lien = (await base.admin.query<{ invite: string | null; lie: boolean; score: number | null }>(
      'SELECT invite_joueur_id AS invite, lie_le IS NOT NULL AS lie, score_entree AS score FROM invitation WHERE empreinte_jeton = $1', [h])).rows[0];
    assert.deepEqual(lien, { invite: null, lie: true, score: null });
    assert.deepEqual((await entrant(null, 'POST', '/api/lien', { jeton: lienMarie })).json.donnees, { etat: 'deja_servi', invitant: 'Thomas-F9Q' });
    assert.equal((await entrant(marie, 'GET', '/api/etat')).json.donnees.session, 'aucune', 'sa session est partie avec lui');
  });
});

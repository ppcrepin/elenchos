// Les cercles, l'invitation, l'annonce d'arrivée et le miroir (travail 2-4 ; CONTRAT.md, 2.6 et 2.7 ;
// src/serveur/routes/cercles.ts), sur une base d'essai et par le vrai serveur HTTP :
// - créer un cercle (5.1, 5.6) : le trio d'entrée du lot dans l'ordre de son rang, le rond, trois cercles au plus, un
//   renvoi qui ne crée pas de doublon, les noms refusés ;
// - Le Cercle (4.2, 1.15, 5.13) : les visages par ordre d'arrivée, les titres de la semaine et la surprise, rien
//   d'annoncé plus tard, les bandeaux une fois, lancé à trois, complet à dix ;
// - inviter (1.14) : la phrase d'accord avec sa version (P-35), le lien après « # » et son seul hachage en base (P-29),
//   7 jours, les liens encore valables ;
// - l'annonce d'arrivée (1.10) : au deuxième membre seulement, jamais au troisième, qui lance le cercle, ni ensuite
//   (`produit.md` §5, maquettes 1.10 et 1.15 ; lecture de Game design, etape2-lectures-gd.md, 2-4 lecture 1), à
//   l'invitant, avec le score à l'écran, ou la phrase des surprises à 0 ou 1 (E10 ; même lecture, 2-4 lecture 7), et
//   sans lui dans le message (D-006, D-011, D-061) ; le message coupé, l'abonnement qu'Apple refuse ;
// - le miroir (1.11) : le créateur devine son premier invité, texte par texte, jugé sur le côté (D-011), le bilan
//   (E10), non conservé (D-006) : il part avec le score, à la lecture de l'annonce, au départ de l'invité, au ménage ;
// - la journée : « Il faut trois joueurs pour deviner. », « Tu as rejoint {nom}. » une fois ;
// - la ligne rouge du cloisonnement : pour chaque route, un membre d'un autre cercle ne reçoit rien, et le traceur d'un
//   cercle n'apparaît dans aucune réponse faite à un autre ; les lectures ne changent rien ; listes fermées.

import assert from 'node:assert/strict';
import { createHash, randomUUID } from 'node:crypto';
import { after, before, describe, test } from 'node:test';
import { enTransaction } from '../../src/base/connexion.ts';
import { toutEffacer } from '../../src/base/effacement.ts';
import { passerLeMenage } from '../../src/base/menage.ts';
import { MESSAGES_ARRIVEE, type MessageApns } from '../../src/contrat.ts';
import type { EnvoyeurApns, ResultatApns } from '../../src/serveur/apns.ts';
import { b64url, empreinte } from '../../src/serveur/crypto.ts';
import { creerJournal } from '../../src/serveur/journal.ts';
import { typographier } from '../../src/serveur/phrases.ts';
import { candidatsRond, creerCercles, insererPlace, rondLibre, texteAnnonce, type AnnonceAEnvoyer } from '../../src/serveur/routes/cercles.ts';
import { ouvrirSession } from '../../src/serveur/sessions.ts';
import { commeLeJoueur, type ContexteAvecSession } from '../../src/serveur/transaction.ts';
import type { ModeRoles } from '../../src/serveur/config.ts';
import {
  baseDeTest, CLE_REPONSES_TEST, commeJoueur, contenuPublic, creerCercle, inviter, nouveauJoueur, repondre, type BaseDeTest, type Cercle, type Joueur,
} from './aides.ts';
import { lecturesSansEffet } from './aides-lectures.ts';
import { ADRESSE_PUBLIQUE, avecSaRevelation, serveurDeTest, type ServeurDeTest } from './aides-serveur.ts';

const MARDI_15H = new Date('2026-10-20T13:00:00Z'); // mardi 20 octobre 2026, 15h à Paris : jour de jeu du mardi
const PLUS_TARD = (minutes: number) => new Date(MARDI_15H.getTime() + minutes * 60_000);

/** Les raisons des trois textes d'entrée, comme les porte le lot (`contenu.raisons`). */
const RAISONS = (t: string) => ['r1', 'r2', 'r3', 'r4'].map((id) => ({ id, texte: `Argument ${id} de ${t}.` }));
/** L'ordre d'affichage, recalculé ici d'après FORMAT.md, partie 4, sans le code du serveur. */
const affichees = (t: string) => RAISONS(t)
  .map((r) => ({ ...r, h: createHash('sha256').update(`elenchos|ordre-raisons|${t}|${r.id}`).digest('hex') }))
  .sort((a, b) => a.h.localeCompare(b.h));

type Fausse = { envoyeur: EnvoyeurApns; envoyes: { jeton: string; message: MessageApns }[]; refuser: Set<string> };
function fauxEnvoyeur(): Fausse {
  const envoyes: Fausse['envoyes'] = [];
  const refuser = new Set<string>();
  return {
    envoyes, refuser,
    envoyeur: {
      async envoyer(jeton, message): Promise<ResultatApns> {
        envoyes.push({ jeton, message });
        return refuser.has(jeton) ? { statut: 410, raison: 'Unregistered', retirer: true } : { statut: 200, raison: null, retirer: false };
      },
      fermer() {},
    },
  };
}

describe('les cercles, l’invitation, l’annonce d’arrivée et le miroir (2-4)', () => {
  let base: BaseDeTest;
  let s: ServeurDeTest;
  let faux: Fausse;
  let cercles: ReturnType<typeof creerCercles>;
  const lignesJournal: string[] = [];
  const jetons = new Map<string, string>();
  const J: Record<string, Joueur> = {};

  const sessionDe = async (j: Joueur): Promise<string> => {
    const deja = jetons.get(j.id);
    if (deja) return deja;
    const jeton = await enTransaction(base.module('comptes'), {}, (c) =>
      ouvrirSession(c, s.config.secretSession as Buffer, j.id, new Date(MARDI_15H.getTime() + 60 * 86_400_000)));
    jetons.set(j.id, jeton);
    return jeton;
  };
  const appel = async (j: Joueur | null, methode: 'GET' | 'POST', chemin: string, corps?: unknown) =>
    s.demande(methode, chemin, { ...(j ? { jeton: await sessionDe(j) } : {}), ...(corps === undefined ? {} : { corps }) });
  const ctxDe = (j: Joueur, maintenant = s.horloge.maintenant()): ContexteAvecSession =>
    ({ maintenant, session: { id: randomUUID(), joueur: j.id, etat: 'compte', expireLe: PLUS_TARD(99_999) }, lecture: false });
  // Chaque création et chaque entrée a lieu une seconde après la précédente : l'ordre d'arrivée (E10) est celui du test.
  const creer = async (j: Joueur, nom: string): Promise<string> => {
    s.horloge.avancer(1000);
    const r = await appel(j, 'POST', '/api/cercle', { nom });
    assert.equal(r.statut, 200, JSON.stringify(r.json));
    return r.json.donnees.cercle.id as string;
  };
  const lienDe = async (j: Joueur, cercle: string): Promise<string> => {
    const r = await appel(j, 'POST', '/api/inviter', { cercle, accordVersion: '1' });
    assert.equal(r.statut, 200, JSON.stringify(r.json));
    return r.json.donnees.lien as string;
  };

  /** L'entrée d'un invité, comme la fera 2-3 : le lien lié à lui, sa place, le score de son défi, puis l'accroche de
   *  2-4 dans la même transaction ; le message après. Rend ce que `noter` a rendu. */
  async function entrerParLeLien(j: Joueur, lien: string, score: number): Promise<AnnonceAEnvoyer | null> {
    s.horloge.avancer(1000);
    const maintenant = s.horloge.maintenant();
    const jeton = lien.split('#lien=')[1] as string;
    const h = empreinte(s.config.secretSession as Buffer, 'jeton-invitation', jeton);
    const ctx = ctxDe(j, maintenant);
    const annonce = await commeLeJoueur(base.module('jeu'), ctx, async (c) => {
      const inv = (await c.query<{ id: string; cercle: string }>(
        `UPDATE invitation SET invite_joueur_id = $1, lie_le = instant_du_jeu(), score_entree = $3
          WHERE empreinte_jeton = $2 AND lie_le IS NULL RETURNING id, cercle_id AS cercle`, [j.id, h, score])).rows[0];
      assert.ok(inv, 'le lien existe et n’a pas servi');
      // Avant d'entrer, l'invité ne voit pas les ronds des membres (P-25) : `insererPlace` les essaie dans l'ordre.
      assert.equal((await c.query('SELECT rond FROM membre WHERE cercle_id = $1', [inv.cercle])).rowCount, 1, 'seulement l’invitant');
      const { membre } = await insererPlace(c, { cercle: inv.cercle, joueur: j.id, pseudo: j.pseudo, createur: false });
      return cercles.arrivee.noter(c, ctx, { invitation: inv.id, membre });
    }, { jeton: h });
    if (annonce) await cercles.arrivee.envoyer(annonce, maintenant);
    return annonce;
  }

  before(async () => {
    base = await baseDeTest('roles');
    await contenuPublic(base);
    // Le trio d'entrée, rangé par le lot dans un autre ordre que celui des identifiants : T03, T01, T02. Gardé comme
    // l'import le garde (src/serveur/textes.ts) : le texte du lot, et l'ordre d'affichage de ses raisons.
    for (const [t, rang] of [['T03', 1], ['T01', 2], ['T02', 3]] as const) {
      await base.module('proprietaire').query('UPDATE texte SET contenu = $2 WHERE id = $1',
        [t, JSON.stringify({ titre: `Texte d'entrée ${t}`, rang, raisons: RAISONS(t), ordreRaisons: affichees(t).map((r) => r.id) })]);
    }
    s = await serveurDeTest(base, MARDI_15H, { CLE_REPONSES: b64url(CLE_REPONSES_TEST) });
    faux = fauxEnvoyeur();
    cercles = avecSaRevelation(creerCercles, {
      pools: { jeu: base.module('jeu'), comptes: base.module('comptes'), envoi: base.module('envoi') },
      config: s.config, verificateur: null, journal: creerJournal((t) => lignesJournal.push(t)), envoyeur: faux.envoyeur,
      gardeDesBadges: null, estCoupe: () => false,
    });
    for (const [nom, pseudo] of [['thomas', 'Thomas-A7Q2'], ['marie', 'Marie-A7Q2'], ['hugo', 'Hugo-A7Q2'], ['paul', 'Paul-A7Q2'],
      ['lea', 'Lea-B7Q2'], ['ines', 'Ines-B7Q2'], ['zoe', 'Zoe-C7Q2']] as const) {
      J[nom] = await nouveauJoueur(base, pseudo, pseudo.charAt(0));
    }
    // Les réponses d'entrée de chacun (le défi fait) : Marie, Très défavorable sur T03 (raison de rang 2), Neutre sur
    // T01 (aucune), Très favorable sur T02 (rang 1).
    const entree: Record<string, [number, number][]> = { marie: [[1, 2], [3, 0], [5, 1]] };
    for (const [nom, j] of Object.entries(J)) {
      const r = entree[nom] ?? [[3, 1], [3, 1], [3, 1]];
      await commeJoueur(base, j.id, async (c) => {
        for (const [i, t] of ['T03', 'T01', 'T02'].entries()) {
          const [position, raison] = r[i] as [number, number];
          await repondre(c, j, t, { position: position as 1 | 2 | 3 | 4 | 5, raison: raison as 0 | 1 | 2 | 3 | 4 }, 'entree');
        }
      });
    }
  });
  after(async () => {
    await s?.fin();
    await base?.fin();
  });

  let famille = '';
  let lienMarie = '';

  test('créer un cercle : le trio du lot dans l’ordre de son rang, le rond, la place de créateur ; l’état passe au jeu', async () => {
    const t = J.thomas as Joueur;
    assert.deepEqual((await appel(t, 'GET', '/api/etat')).json.donnees.parcours, { etape: 'nommer_cercle', premierCercle: true });
    assert.deepEqual((await appel(t, 'GET', '/api/cercles')).json.donnees, { cercles: [], peutCreer: true });
    s.horloge.avancer(1000);
    const r = await appel(t, 'POST', '/api/cercle', { nom: '  Famille   A7Q2 ' });
    assert.equal(r.statut, 200);
    assert.deepEqual(Object.keys(r.json.donnees), ['cercle']);
    assert.deepEqual(Object.keys(r.json.donnees.cercle).sort(), ['id', 'nom']);
    assert.equal(r.json.donnees.cercle.nom, 'Famille A7Q2');
    famille = r.json.donnees.cercle.id;
    const enBase = (await base.admin.query('SELECT intitule, entree_1, entree_2, entree_3 FROM cercle WHERE id = $1', [famille])).rows[0];
    assert.deepEqual({ ...enBase }, { intitule: 'Famille A7Q2', entree_1: 'T03', entree_2: 'T01', entree_3: 'T02' });
    const place = (await base.admin.query('SELECT rond, createur FROM membre WHERE cercle_id = $1', [famille])).rows[0];
    assert.deepEqual({ ...place }, { rond: 'T', createur: true });
    assert.deepEqual((await appel(t, 'GET', '/api/etat')).json.donnees.parcours, { etape: 'jeu' });
    // Un renvoi après une coupure : le même cercle, pas un second.
    const renvoi = await appel(t, 'POST', '/api/cercle', { nom: 'famille a7q2' });
    assert.equal(renvoi.json.donnees.cercle.id, famille);
    assert.equal((await base.admin.query('SELECT 1 FROM membre WHERE joueur_id = $1', [t.id])).rowCount, 1);
  });

  test('trois cercles au plus ; des noms refusés ; sans session, une session provisoire, un corps mal formé', async () => {
    const z = J.zoe as Joueur;
    await creer(z, 'Un-C7Q2');
    await creer(z, 'Deux-C7Q2');
    assert.deepEqual((await appel(z, 'GET', '/api/cercles')).json.donnees.peutCreer, true);
    await creer(z, 'Trois-C7Q2');
    const liste = (await appel(z, 'GET', '/api/cercles')).json.donnees;
    assert.deepEqual(liste.cercles.map((x: { nom: string }) => x.nom), ['Un-C7Q2', 'Deux-C7Q2', 'Trois-C7Q2']);
    assert.equal(liste.peutCreer, false);
    const quatre = await appel(z, 'POST', '/api/cercle', { nom: 'Quatre-C7Q2' });
    assert.deepEqual([quatre.statut, quatre.json.erreur], [409, 'trois_cercles']);
    for (const nom of ['', '   ', 'a'.repeat(41), 'x@y', 'a/b', 'c:d', '<b>', 'IP 10.0.0.1', 'zéro\u200blargeur', 'tab\u0007']) {
      const r = await appel(J.thomas as Joueur, 'POST', '/api/cercle', { nom });
      assert.deepEqual([r.statut, r.json.erreur], [422, 'nom_invalide'], JSON.stringify(nom));
    }
    assert.equal((await appel(J.paul as Joueur, 'POST', '/api/cercle', { nom: 'é'.repeat(40) })).statut, 200, '40 caractères passent');
    for (const corps of [{}, { nom: 3 }, { nom: 'x', autre: 1 }]) {
      assert.equal((await appel(J.thomas as Joueur, 'POST', '/api/cercle', corps)).json.erreur, 'requete_invalide');
    }
    assert.equal((await appel(null, 'POST', '/api/cercle', { nom: 'x' })).json.erreur, 'non_connecte');
    assert.equal((await appel(null, 'GET', '/api/cercles')).json.erreur, 'non_connecte');
    const provisoire = randomUUID();
    await commeJoueur(base, provisoire, (c) => c.query("INSERT INTO joueur (id, etat, cree_le) VALUES ($1, 'provisoire', now())", [provisoire]));
    const jp = await enTransaction(base.module('comptes'), {}, (c) => ouvrirSession(c, s.config.secretSession as Buffer, provisoire, PLUS_TARD(600)));
    for (const [m, c, corps] of [['POST', '/api/cercle', { nom: 'x' }], ['GET', '/api/cercles', undefined]] as const) {
      assert.equal((await s.demande(m, c, { jeton: jp, ...(corps ? { corps } : {}) })).json.erreur, 'etape_incorrecte');
    }
    assert.equal((await s.demande('GET', '/api/miroir', { jeton: jp })).json.erreur, 'rien_a_deviner');
  });

  test('inviter : la phrase d’accord avec sa version, un lien après « # » valable 7 jours, son empreinte seule en base', async () => {
    const t = J.thomas as Joueur;
    const voir = await appel(t, 'POST', '/api/inviter/voir', { cercle: famille });
    assert.equal(voir.statut, 200);
    assert.deepEqual(voir.json.donnees, {
      cercle: { id: famille, nom: 'Famille A7Q2' },
      accord: { version: '1', phrase: typographier('Tu envoies tes 3 réponses à la personne que tu invites. Ce lien est pour elle seule.') },
      liensEnvoyes: 0, lance: false, complet: false, demonstration: false,
    });
    assert.equal((await appel(t, 'POST', '/api/inviter', { cercle: famille, accordVersion: '2' })).json.erreur, 'accord_perime');
    const t0 = s.horloge.maintenant();
    lienMarie = await lienDe(t, famille);
    const m = /^https:\/\/elenchos\.exemple\.invalid\/invitation#lien=([A-Za-z0-9_-]{43})$/.exec(lienMarie);
    assert.ok(m && lienMarie.startsWith(ADRESSE_PUBLIQUE), lienMarie);
    const jeton = m[1] as string;
    const ligne = (await base.admin.query(
      `SELECT i.sorte, i.empreinte_jeton, i.accord_invitant_version AS version, i.accord_invitant_le AS accord, i.expire_le, i.lie_le,
              i.invite_joueur_id, m.joueur_id AS invitant FROM invitation i JOIN membre m ON m.id = i.invitant_membre_id
        WHERE i.cercle_id = $1`, [famille])).rows[0];
    assert.equal(ligne.sorte, 'invite');
    assert.equal(ligne.empreinte_jeton, empreinte(s.config.secretSession as Buffer, 'jeton-invitation', jeton));
    assert.equal(ligne.version, 1);
    assert.equal(ligne.accord.toISOString(), t0.toISOString());
    assert.equal(ligne.expire_le.toISOString(), new Date(t0.getTime() + 7 * 86_400_000).toISOString());
    assert.deepEqual([ligne.lie_le, ligne.invite_joueur_id, ligne.invitant], [null, null, t.id]);
    assert.ok(!(await base.admin.query('SELECT * FROM invitation')).rows.some((l) => JSON.stringify(l).includes(jeton)), 'le jeton n’est jamais en base');
    assert.equal((await appel(t, 'POST', '/api/inviter/voir', { cercle: famille })).json.donnees.liensEnvoyes, 1);
    for (const corps of [{ cercle: famille }, { cercle: famille, accordVersion: 1 }, { cercle: 'x y', accordVersion: '1' }]) {
      assert.equal((await appel(t, 'POST', '/api/inviter', corps)).json.erreur, 'requete_invalide');
    }
  });

  test('le deuxième membre : annonce à l’invitant, avec le score à l’écran, sans lui dans le message ; le miroir est prêt', async () => {
    const t = J.thomas as Joueur;
    const annonce = await entrerParLeLien(J.marie as Joueur, lienMarie, 2);
    assert.deepEqual(annonce, { invitant: t.id, texte: 'Marie-A7Q2 a relevé ton défi. À ton tour de deviner Marie-A7Q2.' });
    assert.equal(faux.envoyes.length, 1);
    const e = faux.envoyes[0];
    assert.equal(e?.jeton, t.jeton);
    assert.deepEqual(Object.keys(e?.message ?? {}).sort(), ['aps', 'envoi']);
    assert.equal(e?.message.aps.alert.body, (MESSAGES_ARRIVEE[0] as string).split('{pseudo}').join('Marie-A7Q2'));
    assert.ok(!e?.message.aps.alert.body.includes('trouvé'), 'jamais le score dans le message (D-061)');
    assert.equal(e?.message.aps['mutable-content'], 1);
    const envoi = (await base.admin.query('SELECT sorte, reponse_code FROM envoi WHERE id = $1', [e?.message.envoi])).rows[0];
    assert.deepEqual({ ...envoi }, { sorte: 'arrivee', reponse_code: 200 });
    const etat = (await appel(t, 'GET', '/api/etat')).json.donnees;
    assert.equal(etat.annonces.length, 1);
    const a = etat.annonces[0];
    assert.deepEqual(Object.keys(a).sort(), ['aDeviner', 'cercle', 'texte', 'visage']);
    assert.deepEqual(a.cercle, { id: famille, nom: 'Famille A7Q2' });
    assert.deepEqual(Object.keys(a.visage).sort(), ['id', 'pseudo', 'rond']);
    assert.deepEqual([a.visage.pseudo, a.visage.rond, a.aDeviner], ['Marie-A7Q2', 'M', true]);
    assert.equal(a.texte, 'Marie-A7Q2 a trouvé 2\u00a0de tes 3\u00a0réponses. À ton tour de deviner Marie-A7Q2.');
    // Marie n'a pas d'annonce ; personne d'autre non plus.
    assert.deepEqual((await appel(J.marie as Joueur, 'GET', '/api/etat')).json.donnees.annonces, []);
    assert.equal((await base.admin.query('SELECT faits, trouves FROM miroir')).rowCount, 1);
  });

  test('le miroir : texte par texte dans l’ordre du trio, jugé sur le côté, la seule réponse de l’invité ; puis le bilan', async () => {
    const t = J.thomas as Joueur;
    const visageMarie = (await appel(t, 'GET', '/api/etat')).json.donnees.annonces[0].visage;
    const premier = await appel(t, 'GET', '/api/miroir');
    assert.equal(premier.statut, 200);
    assert.deepEqual(premier.json.donnees, {
      etat: 'texte', cercle: { id: famille, nom: 'Famille A7Q2' }, invite: visageMarie, rang: 1,
      texte: { id: 'T03', titre: 'Texte d’entrée T03' },
    });
    // Hors de l'ordre : refusé, sans rien changer.
    assert.equal((await appel(t, 'POST', '/api/miroir/parier', { cercle: famille, texte: 'T01', pari: 3 })).json.erreur, 'etape_incorrecte');
    const p1 = await appel(t, 'POST', '/api/miroir/parier', { cercle: famille, texte: 'T03', pari: 2 });
    assert.equal(p1.statut, 200);
    const r2 = affichees('T03')[1] as { texte: string };
    assert.deepEqual(p1.json.donnees, {
      rang: 1, pari: { position: 2, verdict: 'juste' }, reponseInvite: { position: 1, raison: { rang: 2, texte: typographier(r2.texte) } },
    });
    // Le même pari renvoyé (une coupure) : pas un second.
    assert.equal((await appel(t, 'POST', '/api/miroir/parier', { cercle: famille, texte: 'T03', pari: 2 })).json.erreur, 'etape_incorrecte');
    assert.equal((await appel(t, 'GET', '/api/miroir')).json.donnees.texte.id, 'T01');
    const p2 = await appel(t, 'POST', '/api/miroir/parier', { cercle: famille, texte: 'T01', pari: 4 });
    assert.deepEqual(p2.json.donnees, { rang: 2, pari: { position: 4, verdict: 'faux' }, reponseInvite: { position: 3, raison: 'aucune' } });
    const p3 = await appel(t, 'POST', '/api/miroir/parier', { cercle: famille, texte: 'T02', pari: 4 });
    assert.equal(p3.json.donnees.pari.verdict, 'juste');
    assert.deepEqual(p3.json.donnees.reponseInvite.raison, { rang: 1, texte: typographier((affichees('T02')[0] as { texte: string }).texte) });
    const bilan = await appel(t, 'GET', '/api/miroir');
    assert.deepEqual(bilan.json.donnees, {
      etat: 'bilan', cercle: { id: famille, nom: 'Famille A7Q2' }, autre: visageMarie, forme: 'score', trouves: 2, surprises: 1,
    });
    assert.equal((await appel(t, 'POST', '/api/miroir/parier', { cercle: famille, texte: 'T02', pari: 4 })).json.erreur, 'etape_incorrecte');
    // Les paris ne sont pas gardés : seulement combien étaient justes.
    assert.deepEqual({ ...(await base.admin.query('SELECT faits, trouves FROM miroir')).rows[0] }, { faits: 3, trouves: 2 });
    // Marie, qui est devinée, n'a rien à deviner ; un corps mal formé est refusé.
    assert.equal((await appel(J.marie as Joueur, 'GET', '/api/miroir')).json.erreur, 'rien_a_deviner');
    assert.equal((await appel(J.marie as Joueur, 'POST', '/api/miroir/parier', { cercle: famille, texte: 'T03', pari: 2 })).json.erreur, 'rien_a_deviner');
    for (const corps of [{ cercle: famille, texte: 'T03', pari: 6 }, { cercle: famille, texte: 'X1', pari: 2 }, { cercle: famille, texte: 'T03' }]) {
      assert.equal((await appel(t, 'POST', '/api/miroir/parier', corps)).json.erreur, 'requete_invalide');
    }
  });

  test('le troisième membre lance le cercle : ni annonce ni message, son score part aussitôt ; « lancé » une fois', async () => {
    const marie = J.marie as Joueur;
    const avant = faux.envoyes.length;
    assert.equal(await entrerParLeLien(J.hugo as Joueur, await lienDe(marie, famille), 1), null);
    assert.equal(faux.envoyes.length, avant, 'aucun message : dès trois membres, il ne reste que celui de 18h');
    const scores = (await base.admin.query<{ score: number | null }>(
      'SELECT i.score_entree AS score FROM invitation i WHERE i.invite_joueur_id = $1', [(J.hugo as Joueur).id])).rows;
    assert.deepEqual(scores, [{ score: null }]);
    assert.deepEqual((await appel(marie, 'GET', '/api/etat')).json.donnees.annonces, [], 'aucune annonce à l’écran non plus');
    assert.equal((await appel(J.thomas as Joueur, 'GET', '/api/etat')).json.donnees.annonces.length, 1, 'Thomas n’a que celle de Marie');
    const vu = await appel(marie, 'POST', '/api/cercle/voir', { cercle: famille });
    assert.equal(vu.json.donnees.bandeau, 'cercle_lance');
    assert.equal(vu.json.donnees.lance, true);
    assert.deepEqual(vu.json.donnees.membres.map((x: { visage: { pseudo: string }; moi: boolean }) => [x.visage.pseudo, x.moi]),
      [['Thomas-A7Q2', false], ['Marie-A7Q2', true], ['Hugo-A7Q2', false]]);
    assert.deepEqual((await appel(marie, 'POST', '/api/vu', { objet: 'cercle_lance', cercle: famille })).json.donnees, { note: true });
    assert.equal((await appel(marie, 'POST', '/api/cercle/voir', { cercle: famille })).json.donnees.bandeau, null);
    assert.equal((await appel(J.thomas as Joueur, 'POST', '/api/cercle/voir', { cercle: famille })).json.donnees.bandeau, 'cercle_lance',
      'une fois par membre');
  });

  test('le quatrième membre : aucune annonce, aucun message, et son score part aussitôt', async () => {
    const t = J.thomas as Joueur;
    const avant = faux.envoyes.length;
    assert.equal(await entrerParLeLien(J.paul as Joueur, await lienDe(t, famille), 3), null);
    assert.equal(faux.envoyes.length, avant);
    const scores = (await base.admin.query<{ score: number | null }>(
      'SELECT i.score_entree AS score FROM invitation i WHERE i.invite_joueur_id = $1', [(J.paul as Joueur).id])).rows;
    assert.deepEqual(scores, [{ score: null }]);
    assert.equal((await appel(t, 'GET', '/api/etat')).json.donnees.annonces.length, 1);
    // À quatre, « Vous êtes trois » ne se lit plus : il serait faux.
    assert.equal((await appel(t, 'POST', '/api/cercle/voir', { cercle: famille })).json.donnees.bandeau, null);
  });

  test('l’annonce vue : le score et le miroir s’effacent, rien n’est plus à deviner', async () => {
    const t = J.thomas as Joueur;
    assert.equal((await appel(t, 'POST', '/api/vu', { objet: 'annonces', cercle: null })).statut, 200);
    assert.deepEqual((await appel(t, 'GET', '/api/etat')).json.donnees.annonces, []);
    assert.equal((await base.admin.query('SELECT 1 FROM miroir')).rowCount, 0);
    assert.equal((await appel(t, 'GET', '/api/miroir')).json.erreur, 'rien_a_deviner');
  });

  test('à 1 réponse trouvée, la phrase des surprises à l’écran ; le message coupé ne part pas ; « vu » d’un seul cercle', async () => {
    const zoe = J.zoe as Joueur;
    const [z1, z2] = ((await appel(zoe, 'GET', '/api/cercles')).json.donnees.cercles as { id: string }[]).map((x) => x.id);
    await commeJoueur(base, zoe.id, (c) => c.query('INSERT INTO message_coupe (joueur_id) VALUES ($1)', [zoe.id]));
    const avant = faux.envoyes.length;
    const annonce = await entrerParLeLien(J.paul as Joueur, await lienDe(zoe, z1 as string), 1);
    // Le message, sans le score, est prêt (le deuxième membre, que la créatrice doit deviner) ; il ne part pas.
    assert.deepEqual(annonce, { invitant: zoe.id, texte: 'Paul-A7Q2 a relevé ton défi. À ton tour de deviner Paul-A7Q2.' });
    assert.equal(faux.envoyes.length, avant, 'Zoé a coupé le message : rien ne part');
    const a = (await appel(zoe, 'GET', '/api/etat')).json.donnees.annonces;
    assert.equal(a.length, 1);
    assert.deepEqual([a[0].visage.pseudo, a[0].aDeviner, a[0].texte],
      ['Paul-A7Q2', true, 'Tu as réussi à surprendre Paul-A7Q2 deux fois. À ton tour de deviner Paul-A7Q2.']);
    assert.ok(!a[0].texte.includes('trouvé'), 'jamais « a trouvé 1 de tes 3 réponses »');
    // « Vu » dans un autre de ses cercles n'efface que celles de ce cercle-là.
    assert.equal((await appel(zoe, 'POST', '/api/vu', { objet: 'annonces', cercle: z2 })).statut, 200);
    assert.equal((await appel(zoe, 'GET', '/api/etat')).json.donnees.annonces.length, 1);
    assert.equal((await appel(zoe, 'POST', '/api/vu', { objet: 'annonces', cercle: z1 })).statut, 200);
    assert.deepEqual((await appel(zoe, 'GET', '/api/etat')).json.donnees.annonces, []);
  });

  test('l’invité s’efface : son annonce et le miroir partent avec lui ; l’abonnement qu’Apple refuse est retiré', async () => {
    const lea = J.lea as Joueur;
    const amis = await creer(lea, 'Amis-B7Q2');
    faux.refuser.add(lea.jeton);
    const annonce = await entrerParLeLien(J.ines as Joueur, await lienDe(lea, amis), 0);
    assert.equal(annonce?.texte, 'Ines-B7Q2 a relevé ton défi. À ton tour de deviner Ines-B7Q2.');
    assert.equal((await base.admin.query('SELECT 1 FROM abonnement WHERE joueur_id = $1', [lea.id])).rowCount, 0, 'retiré après le 410');
    assert.ok(lignesJournal.some((l) => l.includes('"evenement":"envoi"') && l.includes('abonnement retire')));
    assert.ok(!lignesJournal.join('').includes('B7Q2'), 'rien du joueur dans le journal');
    const a = (await appel(lea, 'GET', '/api/etat')).json.donnees.annonces;
    assert.equal(a[0].texte, 'Tu as réussi à surprendre Ines-B7Q2 trois fois. À ton tour de deviner Ines-B7Q2.', 'à 0 : la phrase des surprises (E10)');
    assert.equal((await appel(lea, 'GET', '/api/miroir')).json.donnees.etat, 'texte');
    await toutEffacer(base.module('menage'), (J.ines as Joueur).id, s.horloge.maintenant());
    assert.deepEqual((await appel(lea, 'GET', '/api/etat')).json.donnees.annonces, []);
    assert.equal((await appel(lea, 'GET', '/api/miroir')).json.erreur, 'rien_a_deviner');
    assert.equal((await base.admin.query('SELECT 1 FROM miroir')).rowCount, 0);
  });

  test('sans envoyeur, aucun message ne part ; l’entrée n’en est pas défaite', async () => {
    const sans = avecSaRevelation(creerCercles, {
      pools: { jeu: base.module('jeu'), comptes: base.module('comptes'), envoi: base.module('envoi') },
      config: s.config, verificateur: null, journal: creerJournal(() => {}), gardeDesBadges: null, estCoupe: () => false,
    });
    const avant = (await base.admin.query('SELECT 1 FROM envoi')).rowCount;
    await sans.arrivee.envoyer({ invitant: (J.thomas as Joueur).id, texte: 'x' }, s.horloge.maintenant());
    assert.equal((await base.admin.query('SELECT 1 FROM envoi')).rowCount, avant);
  });

  test('Le Cercle : les titres de la semaine sous les visages, la surprise, rien d’annoncé plus tard ; les huit barres (lot 4)', async () => {
    const t = J.thomas as Joueur;
    const membres = new Map((await base.admin.query<{ joueur_id: string; id: string }>(
      'SELECT joueur_id, id FROM membre WHERE cercle_id = $1', [famille])).rows.map((l) => [l.joueur_id, l.id]));
    const m = (j: string) => membres.get((J[j] as Joueur).id);
    await commeJoueur(base, t.id, (c) => c.query(
      `INSERT INTO titre (id, cercle_id, sorte, jour, membre_id, texte_id) VALUES
         ($1, $9, 'devin', '2026-10-18', $10, NULL), ($2, $9, 'mystere', '2026-10-18', $11, NULL),
         ($3, $9, 'pas_de_cote', '2026-10-19', $11, 'T04'), ($4, $9, 'surprise', '2026-10-18', NULL, 'T05'),
         ($5, $9, 'devin', '2026-10-11', $12, NULL), ($6, $9, 'fidele', '2026-10-20', $12, NULL),
         ($7, $9, 'surprise', '2026-10-11', NULL, 'T06'), ($8, $9, 'fidele', '2026-10-18', $11, NULL)`,
      [randomUUID(), randomUUID(), randomUUID(), randomUUID(), randomUUID(), randomUUID(), randomUUID(), randomUUID(),
        famille, m('marie'), m('hugo'), m('thomas')]));
    const r = await appel(t, 'POST', '/api/cercle/voir', { cercle: famille });
    assert.equal(r.statut, 200);
    const c = r.json.donnees;
    assert.deepEqual(Object.keys(c).sort(), ['bandeau', 'barres', 'cercle', 'complet', 'lance', 'membres', 'surpriseSemaine', 'titresPasses']);
    for (const x of c.membres) {
      assert.deepEqual(Object.keys(x).sort(), ['distinctions', 'moi', 'visage']);
      assert.deepEqual(Object.keys(x.visage).sort(), ['id', 'pseudo', 'rond']);
    }
    // Le Pas de Côté de Hugo, révélé lundi à 18h : Thomas n'a pas ouvert sa révélation de lundi, il ne l'a pas vu annoncé ;
    // il se montre au plus tard au 18h suivant, mardi (D-115 point 22).
    assert.deepEqual(c.membres.map((x: { visage: { pseudo: string; rond: string }; moi: boolean; distinctions: string[] }) =>
      [x.visage.pseudo, x.visage.rond, x.moi, x.distinctions]), [
      ['Thomas-A7Q2', 'T', true, []], ['Marie-A7Q2', 'M', false, ['devin']],
      ['Hugo-A7Q2', 'H', false, ['mystere', 'fidele']], ['Paul-A7Q2', 'P', false, []],
    ]);
    assert.deepEqual(c.surpriseSemaine, { id: 'T05', titre: 'Texte T05' });
    assert.deepEqual([c.barres.length, c.titresPasses, c.lance, c.complet], [8, true, true, false]);
    // Les visages ne portent que pseudo et rond (P-27) : le numéro de membre n'est pas celui du joueur.
    for (const j of Object.values(J)) assert.ok(!JSON.stringify(c).includes(j.id));
    // Le mardi 18h passé, le jour de jeu du mercredi commence : Le Pas de Côté du lundi se montre (le 18h suivant) ; le
    // Fidèle du mardi, que la révélation du mardi n'annonce pas (un titre ne s'annonce que le dimanche), attend le 18h
    // suivant, mercredi ; les autres restent.
    const maintenant = s.horloge.maintenant();
    s.horloge.regler(new Date('2026-10-20T16:00:00Z'));
    try {
      const apres = (await appel(t, 'POST', '/api/cercle/voir', { cercle: famille })).json.donnees;
      assert.deepEqual(apres.membres.map((x: { distinctions: string[] }) => x.distinctions), [[], ['devin'], ['mystere', 'fidele', 'pas_de_cote'], []]);
      s.horloge.regler(new Date('2026-10-21T15:59:59Z'));
      assert.deepEqual((await appel(t, 'POST', '/api/cercle/voir', { cercle: famille })).json.donnees.membres[0].distinctions, []);
      s.horloge.regler(new Date('2026-10-21T16:00:00Z'));
      assert.deepEqual((await appel(t, 'POST', '/api/cercle/voir', { cercle: famille })).json.donnees.membres[0].distinctions, ['fidele']);
      // Le dimanche 25 à 18h, une nouvelle semaine : les titres du 18 ne sont plus « de la semaine ».
      s.horloge.regler(new Date('2026-10-25T17:00:00Z'));
      const semaineSuivante = (await appel(t, 'POST', '/api/cercle/voir', { cercle: famille })).json.donnees;
      assert.ok(semaineSuivante.membres.every((x: { distinctions: string[] }) => x.distinctions.length === 0));
      assert.equal(semaineSuivante.surpriseSemaine, null);
    } finally {
      s.horloge.regler(maintenant);
    }
  });

  test('complet à dix : plus d’invitation, et Le Cercle le dit', async () => {
    const lea = J.lea as Joueur;
    const dix = await creer(lea, 'Dix-B7Q2');
    for (let i = 1; i <= 9; i++) {
      const j = await nouveauJoueur(base, `Membre${i}-B7Q2`, 'X');
      await entrerParLeLien(j, await lienDe(lea, dix), 1);
    }
    const c = (await appel(lea, 'POST', '/api/cercle/voir', { cercle: dix })).json.donnees;
    assert.deepEqual([c.membres.length, c.complet, c.lance], [10, true, true]);
    assert.equal(new Set(c.membres.map((x: { visage: { rond: string } }) => x.visage.rond.toLowerCase())).size, 10, 'dix ronds distincts');
    assert.equal((await appel(lea, 'POST', '/api/inviter/voir', { cercle: dix })).json.donnees.complet, true);
    const r = await appel(lea, 'POST', '/api/inviter', { cercle: dix, accordVersion: '1' });
    assert.deepEqual([r.statut, r.json.erreur], [409, 'cercle_complet']);
  });

  test('la journée : « Il faut trois joueurs pour deviner. » sans cercle à trois ; « Tu as rejoint {nom}. » une fois', async () => {
    const journee = (j: Joueur) => commeLeJoueur(base.module('jeu'), { ...ctxDe(j), lecture: true }, (c) => cercles.journee(c, ctxDe(j)));
    assert.deepEqual(await journee(J.marie as Joueur), { bandeau: null, arrivee: { cercle: { id: famille, nom: 'Famille A7Q2' } } });
    assert.deepEqual(await journee(J.thomas as Joueur), { bandeau: null, arrivee: null }, 'le créateur n’a rejoint personne');
    assert.equal((await journee(J.zoe as Joueur)).bandeau, 'cercle_incomplet', 'trois cercles, aucun à trois membres');
    assert.equal((await appel(J.marie as Joueur, 'POST', '/api/vu', { objet: 'arrivee', cercle: famille })).statut, 200);
    assert.deepEqual(await journee(J.marie as Joueur), { bandeau: null, arrivee: null });
    // Un objet qui porte son cercle, sans cercle ou sur un cercle qui n'est pas le sien : introuvable.
    assert.equal((await appel(J.marie as Joueur, 'POST', '/api/vu', { objet: 'arrivee', cercle: null })).json.erreur, 'introuvable');
    assert.equal((await appel(J.marie as Joueur, 'POST', '/api/vu', { objet: 'revelation', cercle: null })).json.erreur, 'introuvable',
      'un objet que son travail ne note pas encore (2-7)');
  });

  test('la ligne rouge : un membre d’un autre cercle ne reçoit rien, et le traceur ne passe jamais d’un cercle à l’autre', async () => {
    const t = J.thomas as Joueur;
    const amis = (await appel(J.lea as Joueur, 'GET', '/api/cercles')).json.donnees.cercles[0].id as string;
    // Chaque route qui désigne un cercle, sur le cercle d'un autre : la même réponse qu'un cercle qui n'existe pas.
    const inexistant = randomUUID();
    for (const cercle of [amis, inexistant]) {
      for (const [chemin, corps] of [
        ['/api/cercle/voir', { cercle }], ['/api/inviter/voir', { cercle }], ['/api/inviter', { cercle, accordVersion: '1' }],
        ['/api/miroir/parier', { cercle, texte: 'T03', pari: 3 }], ['/api/vu', { objet: 'cercle_lance', cercle }],
        ['/api/vu', { objet: 'arrivee', cercle }], ['/api/vu', { objet: 'annonces', cercle }],
      ] as const) {
        const r = await appel(t, 'POST', chemin, corps);
        assert.deepEqual([r.statut, Object.keys(r.json).sort(), r.json.erreur], [404, ['erreur', 'fabricationMinimale', 'horloge', 'ok'], 'introuvable'],
          `${chemin} ${cercle === amis ? 'cercle d’un autre' : 'cercle inexistant'}`);
      }
    }
    assert.equal((await base.admin.query("SELECT 1 FROM invitation WHERE cercle_id = $1 AND invitant_membre_id IN (SELECT id FROM membre WHERE joueur_id = $2)",
      [amis, t.id])).rowCount, 0);
    // Le traceur : rien de « B7Q2 » (Léa, Inès, leurs cercles) dans tout ce que reçoit Thomas, et inversement.
    const toutPour = async (j: Joueur, propres: string[]) => {
      const morceaux = [await appel(j, 'GET', '/api/etat'), await appel(j, 'GET', '/api/cercles'), await appel(j, 'GET', '/api/miroir')];
      for (const c of propres) {
        morceaux.push(await appel(j, 'POST', '/api/cercle/voir', { cercle: c }), await appel(j, 'POST', '/api/inviter/voir', { cercle: c }));
      }
      return morceaux.map((r) => r.texte).join('\n');
    };
    const pourThomas = await toutPour(t, [famille]);
    assert.ok(pourThomas.includes('A7Q2'));
    assert.ok(!pourThomas.includes('B7Q2') && !pourThomas.includes('C7Q2'), 'rien d’un autre cercle pour Thomas');
    const pourLea = await toutPour(J.lea as Joueur, [amis]);
    assert.ok(!pourLea.includes('A7Q2'), 'rien de Famille pour Léa');
  });

  test('les lectures ne changent rien, rejouées sur de vraies données', async () => {
    const t = J.thomas as Joueur;
    // Un miroir en cours, pour que GET /api/miroir lise vraiment quelque chose.
    const club = await creer(t, 'Club-A7Q2');
    await entrerParLeLien(J.marie as Joueur, await lienDe(t, club), 3);
    const jeton = await sessionDe(t);
    assert.equal((await appel(t, 'GET', '/api/miroir')).json.donnees.etat, 'texte');
    const statuts = await lecturesSansEffet(s, base, [
      ['GET', '/api/etat', { jeton }], ['GET', '/api/cercles', { jeton }], ['GET', '/api/miroir', { jeton }],
      ['POST', '/api/cercle/voir', { jeton, corps: { cercle: famille } }], ['POST', '/api/inviter/voir', { jeton, corps: { cercle: club } }],
    ]);
    assert.ok(statuts.every((x) => x === 200), JSON.stringify(statuts));
  });

  test('le miroir part au ménage avec le score, 7 jours après la liaison du lien', async () => {
    assert.ok(((await base.admin.query('SELECT 1 FROM miroir')).rowCount ?? 0) > 0);
    await passerLeMenage(base.module('menage'), new Date(MARDI_15H.getTime() + 8 * 86_400_000));
    assert.equal((await base.admin.query('SELECT 1 FROM miroir')).rowCount, 0);
  });
});

test('le rond (E7) : l’initiale, puis deux lettres, sans accent, la casse comptée pour une', () => {
  assert.equal(rondLibre('Marie', []), 'M');
  assert.equal(rondLibre('Marc', ['M']), 'Ma');
  assert.equal(rondLibre('Mathilde', ['M', 'ma']), 'Mt');
  assert.equal(rondLibre('Élodie', ['E']), 'El');
  assert.equal(rondLibre('123', []), 'X');
  assert.equal(rondLibre('', ['X']), 'Xa');
  const pris: string[] = [];
  for (let i = 0; i < 10; i++) pris.push(rondLibre('Anne', pris));
  assert.equal(new Set(pris.map((r) => r.toLowerCase())).size, 10);
  for (const r of pris) assert.match(r, /^[A-Z][a-z]?$/);
  const c = candidatsRond('Mathilde');
  assert.deepEqual(c.slice(0, 4), ['M', 'Ma', 'Mt', 'Mh']);
  assert.equal(new Set(c).size, c.length, 'aucun rond essayé deux fois');
});

test('l’annonce à l’écran (1.10) : le score à 2 ou 3, la phrase des surprises à 0 ou 1 (E10), sans genre (D-011)', () => {
  const nb = (x: string) => x.replace(/\u00a0/g, ' ');
  assert.equal(nb(texteAnnonce('Marie', 3, true)), 'Marie a trouvé 3 de tes 3 réponses. À ton tour de deviner Marie.');
  assert.equal(nb(texteAnnonce('Marie', 2, false)), 'Marie a trouvé 2 de tes 3 réponses.');
  assert.equal(texteAnnonce('Marie', 1, true), 'Tu as réussi à surprendre Marie deux fois. À ton tour de deviner Marie.');
  assert.equal(texteAnnonce('Marie', 1, false), 'Tu as réussi à surprendre Marie deux fois.');
  assert.equal(texteAnnonce('Marie', 0, true), 'Tu as réussi à surprendre Marie trois fois. À ton tour de deviner Marie.');
  // Le pseudo n'est jamais typographié.
  assert.equal(texteAnnonce("Zo'e :", 0, false), "Tu as réussi à surprendre Zo'e : trois fois.");
});

// L'annonce d'arrivée et le miroir vivent au plus 7 jours après la liaison du lien, même sans le ménage (CONTRAT.md, 2.3
// et 2.7 ; revue de code du lot 7, cinquième tour, constat 5) : le ménage n'efface le score qu'à son premier passage
// après les 7 jours (4h), et la lecture borne d'elle-même. Thomas invite Marie, qui entre ; une minute avant les 7
// jours, l'annonce et le miroir sont là ; une minute après, le ménage n'étant pas passé, le score et le miroir sont
// encore en base, mais ni l'annonce ni le miroir ne se lisent, et on ne parie plus. Joueurs et cercle inventés.
for (const mode of ['roles', 'repli'] as ModeRoles[]) {
  describe(`L’annonce et le miroir, au plus 7 jours après la liaison du lien, sans attendre le ménage, mode « ${mode} »`, () => {
    let base: BaseDeTest;
    let s: ServeurDeTest;
    let thomas: Joueur;
    let marie: Joueur;
    let cercle: Cercle;
    const LIE = new Date('2026-10-20T08:00:00Z'); // mardi 20 octobre 2026, 10h à Paris
    const SEPT_JOURS = 7 * 86_400_000;
    const jeton = (j: Joueur) => enTransaction(base.module('comptes'), {}, (c) =>
      ouvrirSession(c, s.config.secretSession as Buffer, j.id, new Date('2027-03-01T00:00:00Z')));
    /** Ce que lit Thomas à cet instant, et ce que la base garde. */
    const aLInstant = async (instant: Date) => {
      s.horloge.regler(instant);
      const t = await jeton(thomas);
      const etat = await s.demande('GET', '/api/etat', { jeton: t });
      const miroir = await s.demande('GET', '/api/miroir', { jeton: t });
      // Un pari sur un autre texte que le premier : « etape_incorrecte » si le miroir se lit, sans rien changer.
      const pari = await s.demande('POST', '/api/miroir/parier', { jeton: t, corps: { cercle: cercle.id, texte: 'T02', pari: 3 } });
      const l = (await base.admin.query<{ score: number | null; miroirs: number }>(
        `SELECT i.score_entree AS score, (SELECT count(*) FROM miroir m WHERE m.invitation_id = i.id)::int AS miroirs
           FROM invitation i WHERE i.cercle_id = $1 AND i.sorte = 'invite' AND i.lie_le IS NOT NULL`, [cercle.id])).rows[0];
      return {
        annonces: (etat.json.donnees?.annonces as unknown[] | undefined)?.length ?? etat.texte,
        miroir: miroir.json.donnees?.etat ?? miroir.json.erreur, pari: pari.json.erreur ?? pari.texte, enBase: { ...l },
      };
    };
    /** Les scores que donne le fichier « Emporter mes données » du joueur : une liste, en un seul endroit (Juridique,
     *  docs/etape-6/rapports/score-defi-emporter-juridique.md, question 1). */
    type Fichier = { lire_ce_fichier: string[]; cercles: Record<string, unknown>[];
      score_de_ton_defi: { trouvees: number; premiere_reponse_au_defi_le: string }[]; miroir: { textes_devines: number; trouvees: number }[] };
    const fichier = async (j: Joueur): Promise<Fichier> => {
      const r = await s.demande('GET', '/api/reglages/donnees', { jeton: await jeton(j) });
      assert.equal(r.statut, 200, r.texte);
      return JSON.parse(r.json.donnees.contenu) as Fichier;
    };
    const emporte = async (j: Joueur) => (await fichier(j)).score_de_ton_defi;

    before(async () => {
      base = await baseDeTest(mode);
      await contenuPublic(base);
      s = await serveurDeTest(base, LIE, { CLE_REPONSES: b64url(CLE_REPONSES_TEST) });
      thomas = await nouveauJoueur(base, 'Thomas-S7J', 'T');
      marie = await nouveauJoueur(base, 'Marie-S7J', 'M');
      cercle = await creerCercle(base, thomas, 'Famille S7J');
      const lien = await inviter(base, cercle, thomas);
      const cercles = avecSaRevelation(creerCercles, {
        pools: { jeu: base.module('jeu'), comptes: base.module('comptes'), envoi: base.module('envoi') },
        config: s.config, verificateur: null, journal: creerJournal(() => {}), envoyeur: fauxEnvoyeur().envoyeur,
        gardeDesBadges: null, estCoupe: () => false,
      });
      const ctx: ContexteAvecSession = { maintenant: LIE, lecture: false,
        session: { id: randomUUID(), joueur: marie.id, etat: 'compte', expireLe: new Date('2027-03-01T00:00:00Z') } };
      const annonce = await commeJoueur(base, marie.id, async (c) => {
        const inv = (await c.query<{ id: string }>(
          `UPDATE invitation SET invite_joueur_id = $1, lie_le = instant_du_jeu(), score_entree = 2
            WHERE empreinte_jeton = $2 AND lie_le IS NULL RETURNING id`, [marie.id, lien.jeton])).rows[0];
        assert.ok(inv, 'le lien existe et n’a pas servi');
        const { membre } = await insererPlace(c, { cercle: cercle.id, joueur: marie.id, pseudo: marie.pseudo, createur: false });
        return cercles.arrivee.noter(c, ctx, { invitation: inv.id, membre });
      }, lien.jeton, LIE);
      assert.ok(annonce, 'l’arrivée de Marie est annoncée à Thomas');
    });
    after(async () => {
      await s?.fin();
      await base?.fin();
    });

    test('à la milliseconde d’avant les 7 jours, l’annonce et le miroir sont là ; à l’instant exact, sans ménage, plus rien ne se lit, et le score attend le ménage, donné par le seul fichier de l’invitée (revue du sixième tour, remarques et constat 8)', async () => {
      assert.deepEqual(await aLInstant(new Date(LIE.getTime() + SEPT_JOURS - 1)),
        { annonces: 1, miroir: 'texte', pari: 'etape_incorrecte', enBase: { score: 2, miroirs: 1 } });
      assert.deepEqual(await aLInstant(new Date(LIE.getTime() + SEPT_JOURS)),
        { annonces: 0, miroir: 'rien_a_deviner', pari: 'rien_a_deviner', enBase: { score: 2, miroirs: 1 } });
      // D'ici le ménage, le fichier « Emporter mes données » de Marie le donne encore ; celui de Thomas, non (CONTRAT, 2.4).
      assert.deepEqual([await emporte(marie), await emporte(thomas)], [[{ trouvees: 2, premiere_reponse_au_defi_le: LIE.toISOString() }], []]);
      assert.ok((await fichier(marie)).cercles.every((x) => !('score_de_ton_defi' in x)), 'jamais en double dans « cercles »');
      // Le miroir, à l'inverse : dans le seul fichier de Thomas, son créateur (carte des données, `miroir` ; huitième tour).
      const [deMarie, deThomas] = [await fichier(marie), await fichier(thomas)];
      assert.deepEqual([deMarie.miroir.length, deThomas.miroir.length], [0, 1]);
      // Et chaque fichier dit ce que sont le défi en cours, le score et le miroir, et quand ils partent, dans cet ordre
      // (mots de Juridique, neuvième tour : score-defi-emporter-juridique.md, questions 3 b et 2 ;
      // restauration-choix-miroir-juridique.md, partie 3).
      const phrases = [
        '« defi_en_cours » : dans le défi que tu relèves pour entrer dans un cercle, combien de textes tu as déjà devinés. Il sert à reprendre où tu en étais. Il est effacé quand tu rejoins ce cercle. Sinon, 7 jours après ta première réponse au défi, tu ne peux plus le reprendre, et il est effacé au nettoyage suivant, chaque jour à partir de 4h, heure de Paris.',
        '« score_de_ton_defi » : combien de réponses de la personne qui t’invite tu as trouvées pendant ton défi. Il sert à te montrer ton résultat à la fin, puis, si tu rejoins son cercle, à lui annoncer ton arrivée. Il est effacé dès qu’elle a vu cette annonce. Sinon, 7 jours après ta première réponse au défi, elle ne peut plus le voir, et il est effacé au nettoyage suivant, chaque jour à partir de 4h, heure de Paris.',
        '« miroir » : dans un cercle que tu as créé, quand tu devines à ton tour les trois premières réponses de la personne que tu as invitée, combien tu en as devinées (« textes_devines ») et combien tu en as trouvées (« trouvees »). Il ne sert qu’à reprendre où tu en étais, puis à te montrer ton résultat. Il est effacé quand tu reviens au cercle, après ton résultat. Sinon, 7 jours après sa première réponse à ton défi, tu ne peux plus la deviner, et il est effacé au nettoyage suivant, chaque jour à partir de 4h, heure de Paris. Il est aussi effacé si l’un de vous deux quitte le cercle.',
      ].map(typographier);
      for (const f of [deMarie, deThomas]) {
        const ou = phrases.map((ph) => f.lire_ce_fichier.indexOf(ph));
        assert.ok(ou.every((i) => i >= 0), 'les trois phrases, mot pour mot');
        assert.deepEqual(ou, [ou[0], (ou[0] as number) + 1, (ou[0] as number) + 2], 'le défi, puis le score, puis le miroir, à la suite');
      }
    });
  });
}

// Répondre et l'attente de 18h (travail 2-6 ; CONTRAT.md, 2.8, 2.15 et partie 3 ; src/serveur/routes/repondre.ts), sur
// une base d'essai, un lot inventé (`lotInvente`, jamais le vrai lot) et le vrai serveur HTTP. Deviner (2-5) et la
// ligne de la révélation (2-7) ne sont pas encore construits : leurs parties d'Aujourd'hui sont jouées par le test
// (une partie Deviner réglable, « rien » ou « fait », et pas de ligne de révélation) ; tout le reste est le vrai code.
// - Répondre (2.3, 1.12, 5.12) : le texte du jour, sans rien de plus (P-26) ; le bandeau quand il n'y a rien à deviner ;
// - l'écran Répondre signalé (`POST /api/repondre/ouvrir`) : une fois, avec son heure ; la réponse : chiffrée, une seule,
//   pour tous les cercles (règle 3), définitive (règle 7) ; Le Fidèle tenu au geste ;
// - la réponse en retard, de 18h00 à 18h10, si l'écran s'était affiché avant (règle 6, R10) : 17:59:59 contre 18:00:00,
//   18:09:59 contre 18:10:00 ; le refus après 18h, compté une fois par joueur et par texte ;
// - En attendant (2.5, 1.13) : la phrase du jour sous ses quatre formes (R1), le compte à rebours (E1), « déjà joué »,
//   jamais « pas joué » (E10) ;
// - la durée de la raison, droit dans l'histogramme de la semaine, une fois par réponse, sans joueur ni texte (P-40) ;
// - la ligne rouge : un membre d'un autre cercle ne reçoit rien, le traceur ne passe pas, les réponses inversées
//   donnent des réponses identiques octet pour octet avant 18h ; les lectures ne changent rien ; listes fermées.

import assert from 'node:assert/strict';
import http from 'node:http';
import type { AddressInfo } from 'node:net';
import { after, before, describe, test } from 'node:test';
import { lotInvente } from '../../outils/lot-invente.ts';
import { enTransaction } from '../../src/base/connexion.ts';
import type { Repere } from '../../src/contrat.ts';
import { lireConfig } from '../../src/serveur/config.ts';
import { b64url, dechiffrerReponse } from '../../src/serveur/crypto.ts';
import { instantParis } from '../../src/serveur/horloge.ts';
import { creerJournal } from '../../src/serveur/journal.ts';
import { typographier } from '../../src/serveur/phrases.ts';
import type { TableDesRoutes } from '../../src/serveur/routeur.ts';
import { creerAujourdhui, type LireAujourdhui, type ResultatDeviner } from '../../src/serveur/routes/aujourdhui.ts';
import { creerCercles } from '../../src/serveur/routes/cercles.ts';
import type { DependancesRoutes } from '../../src/serveur/routes/commun.ts';
import { BORNES_DUREE, creerRepondre, finDeLaMarque, trancheDeDuree } from '../../src/serveur/routes/repondre.ts';
import { creerServeur, ORIGINE_APPLICATION } from '../../src/serveur/serveur.ts';
import { ouvrirSession } from '../../src/serveur/sessions.ts';
import { horlogeReglable } from '../../src/serveur/horloge.ts';
import { importerLot, lireTexte, raisonsDansLOrdre } from '../../src/serveur/textes.ts';
import {
  baseDeTest, CLE_REPONSES_TEST, commeJoueur, creerCercle, empreinteDe, entrer, inviter, nouveauJoueur, repondre as repondreEnBase,
  type BaseDeTest, type Cercle, type Joueur,
} from './aides.ts';
import { lecturesSansEffet } from './aides-lectures.ts';
import { avecSaRevelation, envDeTest } from './aides-serveur.ts';

// Le calendrier du lot inventé : le texte de rang k s'ouvre à 18h le jour P + k − 1 et est celui du jour de jeu P + k.
const P = '2027-02-15';
const LOT = lotInvente({ jours: 63, premierJour: P });
// Le jour de jeu du mercredi 17 février 2027 : on y répond à T05 (ouvert le mardi 16 à 18h, fermé le 17 à 18h) et on y
// devine T04. En février, Paris est à UTC+1.
const JOUR = '2027-02-17';
const MIDI = instantParis(JOUR, 12, 0);
const a = (h: number, m: number, s = 0) => new Date(instantParis(JOUR, h, m).getTime() + s * 1000);
// Les quatre raisons du lot inventé, par leur identifiant (outils/lot-invente.ts) : r1 sert la valeur de « favorable »,
// r2 et r4 aucune valeur, r3 l'autre valeur, côté « contre ».
const RAISONS: Record<string, string> = {
  r1: 'Les habitants y gagneraient du temps chaque matin.',
  r2: 'Le coût resterait faible pour les communes.',
  r3: 'Les rues deviendraient plus bruyantes le soir.',
  r4: 'Personne ne saurait qui entretiendrait ces installations.',
};

type Reponse = { statut: number; json: any; texte: string };

describe('Répondre et l’attente de 18h (2-6)', () => {
  let base: BaseDeTest;
  let horloge: ReturnType<typeof horlogeReglable>;
  let serveur: http.Server;
  let port = 0;
  const journal: string[] = [];
  /** La partie Deviner d'Aujourd'hui, jouée par le test (2-5 n'est pas encore construit). */
  let deviner: (joueur: string) => ResultatDeviner = () => ({ etape: null, repere: { deviner: 'rien', cercles: [] } });
  let config: ReturnType<typeof lireConfig>;
  const J: Record<string, Joueur> = {};
  const C: Record<string, Cercle> = {};
  const jetons = new Map<string, string>();

  async function demande(methode: 'GET' | 'POST', chemin: string, o: { jeton?: string; corps?: unknown } = {}): Promise<Reponse> {
    const entetes: Record<string, string> = { origin: ORIGINE_APPLICATION };
    if (o.jeton !== undefined) entetes.authorization = `Bearer ${o.jeton}`;
    const corps = o.corps === undefined ? undefined : JSON.stringify(o.corps);
    if (corps !== undefined) entetes['content-type'] = 'application/json';
    return new Promise((resoudre, rejeter) => {
      const req = http.request({ host: '127.0.0.1', port, method: methode, path: chemin, headers: entetes }, (res) => {
        const morceaux: Buffer[] = [];
        res.on('data', (m: Buffer) => morceaux.push(m));
        res.on('end', () => {
          const texte = Buffer.concat(morceaux).toString('utf8');
          let json: unknown = null;
          try { json = texte ? JSON.parse(texte) : null; } catch { json = null; }
          resoudre({ statut: res.statusCode ?? 0, json, texte });
        });
      });
      req.on('error', rejeter);
      if (corps !== undefined) req.write(corps);
      req.end();
    });
  }
  const jetonDe = async (j: Joueur): Promise<string> => {
    const deja = jetons.get(j.id);
    if (deja) return deja;
    const jeton = await enTransaction(base.module('comptes'), {}, (c) =>
      ouvrirSession(c, config.secretSession as Buffer, j.id, new Date(MIDI.getTime() + 90 * 86_400_000)));
    jetons.set(j.id, jeton);
    return jeton;
  };
  const appel = async (j: Joueur, methode: 'GET' | 'POST', chemin: string, corps?: unknown) =>
    demande(methode, chemin, { jeton: await jetonDe(j), ...(corps === undefined ? {} : { corps }) });
  const aujourdhui = async (j: Joueur) => {
    const r = await appel(j, 'GET', '/api/aujourdhui');
    assert.equal(r.statut, 200, r.texte);
    return r.json.donnees;
  };
  /** Le rang d'affichage d'une raison du texte du jour, retrouvé par son argument (l'ordre est tiré par texte). */
  const rangDe = async (j: Joueur, id: string): Promise<number> => {
    const e = (await aujourdhui(j)).etape;
    assert.equal(e.type, 'repondre');
    const r = e.texte.raisons.find((x: { texte: string }) => x.texte === typographier(RAISONS[id] as string));
    assert.ok(r, id);
    return r.rang as number;
  };
  const ouvrir = (j: Joueur, texte = 'T05') => appel(j, 'POST', '/api/repondre/ouvrir', { texte });
  const repondre = (j: Joueur, position: number, raison: number | 'aucune', texte = 'T05') => appel(j, 'POST', '/api/repondre', { texte, position, raison });
  const compteur = async (sorte: string, jour: string): Promise<number> =>
    (await base.admin.query<{ nombre: number }>('SELECT nombre FROM compteur WHERE sorte = $1 AND jour = $2', [sorte, jour])).rows[0]?.nombre ?? 0;
  const histogramme = async () => (await base.admin.query<{ semaine: string; tranche: number; nombre: number }>(
    'SELECT semaine::text, tranche, nombre FROM histogramme_raison ORDER BY semaine, tranche')).rows;
  /** Un membre entré à cette heure (l'ordre d'arrivée, et « arrivé après la fermeture », règle 8). */
  const arriveLe = (cercle: Cercle, j: Joueur, quand: Date) =>
    base.admin.query('UPDATE membre SET arrive_le = $3 WHERE cercle_id = $1 AND joueur_id = $2', [cercle.id, j.id, quand]);

  before(async () => {
    base = await baseDeTest('roles');
    const p = base.module('proprietaire');
    await p.query('INSERT INTO carte_accord (version, empreinte, nouvel_accord) VALUES (1, $1, true)', [empreinteDe('carte-v1')]);
    const r = await importerLot(p, {
      octets: Buffer.from(JSON.stringify(LOT)), confirmations: new Set(), premierJour: P, maintenant: new Date('2027-02-01T09:00:00Z'), enLigne: false,
    });
    assert.equal(r.issue, 'importe');

    // Le monde : « Famille » (Marie, Paul, Hugo), « Amis » (Léa, Hugo, Inès) ; Hugo est dans les deux, Marie n'est
    // que dans Famille. « Duo » (Zoé, Noé) : deux membres. « Neuf » : Rose et Yan, puis Ugo, entré après la fermeture
    // du texte d'hier. Seul : Tom, sans cercle. Inès et Ugo portent la marque du traceur.
    for (const [nom, pseudo, rond] of [['marie', 'Marie', 'M'], ['paul', 'Paul', 'P'], ['hugo', 'Hugo', 'H'], ['lea', 'Lea', 'L'],
      ['ines', 'Ines-Trace6Q2', 'I'], ['zoe', 'Zoe', 'Z'], ['noe', 'Noe', 'N'], ['rose', 'Rose', 'R'], ['yan', 'Yan', 'Y'],
      ['ugo', 'Ugo-Trace6Q2', 'U'], ['tom', 'Tom', 'T']] as const) {
      J[nom] = await nouveauJoueur(base, pseudo, rond);
    }
    const peupler = async (nom: string, createur: Joueur, autres: Joueur[]) => {
      const c = await creerCercle(base, createur, nom);
      for (const j of autres) await entrer(base, c, await inviter(base, c, createur), j);
      C[nom] = c;
    };
    await peupler('Famille', J.marie as Joueur, [J.paul as Joueur, J.hugo as Joueur]);
    await peupler('Amis-Trace6Q2', J.lea as Joueur, [J.hugo as Joueur, J.ines as Joueur]);
    await peupler('Duo', J.zoe as Joueur, [J.noe as Joueur]);
    await peupler('Neuf', J.rose as Joueur, [J.yan as Joueur, J.ugo as Joueur]);
    // L'ordre d'arrivée, net : chacun une minute après le précédent, bien avant le jour du test ; Ugo, lui, entre le
    // mercredi à 9h, après la fermeture de T04 (mardi 18h).
    let t = new Date('2027-01-10T10:00:00Z').getTime();
    for (const [c, js] of [['Famille', ['marie', 'paul', 'hugo']], ['Amis-Trace6Q2', ['lea', 'hugo', 'ines']], ['Duo', ['zoe', 'noe']],
      ['Neuf', ['rose', 'yan']]] as const) {
      for (const j of js) { t += 60_000; await arriveLe(C[c] as Cercle, J[j] as Joueur, new Date(t)); }
    }
    await arriveLe(C.Neuf as Cercle, J.ugo as Joueur, a(9, 0));
    // Hier (T04) : Marie, Paul et Léa ont répondu ; Hugo, Inès, Zoé, Noé, Rose, Yan et Ugo non.
    for (const j of ['marie', 'paul', 'lea']) {
      await commeJoueur(base, (J[j] as Joueur).id, (c) => repondreEnBase(c, J[j] as Joueur, 'T04', { position: 4, raison: 1 }, 'jour'),
        undefined, instantParis('2027-02-16', 9, 0));
    }

    config = lireConfig(envDeTest({ CLE_REPONSES: b64url(CLE_REPONSES_TEST) }));
    horloge = horlogeReglable(MIDI);
    const pools = { jeu: base.module('jeu'), comptes: base.module('comptes'), envoi: base.module('envoi') };
    const j = creerJournal((l) => journal.push(l));
    const d: DependancesRoutes = { pools, config, verificateur: null, journal: j, gardeDesBadges: null, estCoupe: () => false };
    let lire: LireAujourdhui = () => Promise.reject(new Error('pas encore'));
    const rep = creerRepondre(d, { aujourdhui: (c, ctx) => lire(c, ctx) });
    const cercles = avecSaRevelation(creerCercles, d);
    const auj = creerAujourdhui(d, {
      deviner: async (_c, ctx) => deviner(ctx.session.joueur), repondre: rep.partie, enAttendant: rep.enAttendant,
      journee: cercles.journee, revoir: async () => null,
    });
    lire = auj.lireAujourdhui;
    const table: TableDesRoutes = { ...rep.table, ...auj.table };
    serveur = creerServeur({ config, pools, horloge, vitesse: 1, journal: j, table, recu: async () => {} });
    await new Promise<void>((r) => serveur.listen(0, '127.0.0.1', r));
    port = (serveur.address() as AddressInfo).port;
  });
  after(async () => {
    await new Promise<void>((r) => { serveur?.close(() => r()); serveur?.closeAllConnections(); });
    await base?.fin();
  });

  test('Répondre (2.3) : le texte du jour, rien de plus que l’écran (P-26) ; listes fermées', async () => {
    horloge.regler(MIDI);
    const x = await aujourdhui(J.marie as Joueur);
    assert.deepEqual(Object.keys(x).sort(), ['annonceSansTexte', 'arrivee', 'bandeau', 'etape', 'jour', 'repere', 'revoirRevelation']);
    assert.equal(x.annonceSansTexte, null, 'le lot couvre ce soir et demain soir (D-198 point 5)');
    assert.equal(x.jour, 'mercredi');
    assert.deepEqual(Object.keys(x.etape).sort(), ['hierSansTexte', 'rienADeviner', 'texte', 'type']);
    assert.equal(x.etape.hierSansTexte, false);
    assert.deepEqual(Object.keys(x.etape.texte).sort(), ['id', 'lignes', 'raisons', 'titre']);
    assert.equal(x.etape.texte.id, 'T05');
    assert.equal(x.etape.texte.titre, typographier("Parkings de l'essai numéro 2"));
    assert.equal(x.etape.texte.lignes.length, 3);
    assert.deepEqual(x.etape.texte.raisons.map((r: { rang: number }) => r.rang), [1, 2, 3, 4]);
    for (const r of x.etape.texte.raisons) assert.deepEqual(Object.keys(r).sort(), ['rang', 'texte']);
    // Ni auteur, ni tension, ni vote, ni député, ni lien, ni sens : rien de ce qui tombe à 18h (P-26).
    for (const mot of ['auteur', 'vote', 'tension', 'depute', 'scrutin', 'adopte', 'rejete', 'sens', 'pole', 'cote', 'assemblee-nationale']) {
      assert.ok(!JSON.stringify(x).includes(mot), mot);
    }
    assert.deepEqual(x.repere, { deviner: 'rien', repondre: 'en_cours', cercles: [], rienARepondre: false, soirSansTexte: false } satisfies Repere);
  });

  test('le bandeau de Répondre quand il n’y a rien à deviner (1.12, 5.12) : moins de trois, le premier jour, aujourd’hui', async () => {
    horloge.regler(MIDI);
    // Famille a joué hier : Marie, membre depuis longtemps, n'a rien à deviner aujourd'hui (la partie Deviner le dit).
    assert.equal((await aujourdhui(J.marie as Joueur)).etape.rienADeviner, 'aujourd_hui');
    // Duo n'a que deux membres : « dès que vous serez trois », et la journée dit « Il faut trois joueurs ».
    const z = await aujourdhui(J.zoe as Joueur);
    assert.deepEqual([z.etape.rienADeviner, z.bandeau], ['pour_l_instant_moins_de_trois', 'cercle_incomplet']);
    // Neuf : Ugo est entré ce matin, après la fermeture du texte d'hier ; pour Rose, le cercle n'avait que deux
    // membres à cette fermeture. Pour l'un et l'autre, c'est le premier jour.
    assert.equal((await aujourdhui(J.ugo as Joueur)).etape.rienADeviner, 'pour_l_instant');
    assert.equal((await aujourdhui(J.rose as Joueur)).etape.rienADeviner, 'pour_l_instant');
    // Une manche à jouer, ou déjà jouée : aucun bandeau.
    deviner = () => ({ etape: null, repere: { deviner: 'fait', cercles: [] } });
    try {
      assert.equal((await aujourdhui(J.marie as Joueur)).etape.rienADeviner, null);
      assert.equal((await aujourdhui(J.zoe as Joueur)).etape.rienADeviner, null);
    } finally {
      deviner = () => ({ etape: null, repere: { deviner: 'rien', cercles: [] } });
    }
  });

  // Écrit à l'aveugle le 1er janvier 2027 (aucune base là où il a été écrit ; revue de code du soir sans texte, constat 4).
  test('D-198 · « pas de texte hier » : la ligne du jour de jeu d’hier retirée, un ancien membre d’un cercle de trois a `hierSansTexte`, pas l’arrivant du jour', async () => {
    horloge.regler(MIDI);
    const hier = '2027-02-16'; // le jour de jeu de T04, que l'on devinerait aujourd'hui
    const ligne = (await base.admin.query<{ texte_id: string }>('SELECT texte_id FROM calendrier WHERE jour = $1', [hier])).rows[0];
    assert.ok(ligne, 'la ligne d’hier');
    await base.admin.query('DELETE FROM calendrier WHERE jour = $1', [hier]);
    try {
      const m = (await aujourdhui(J.marie as Joueur)).etape;
      assert.deepEqual([m.type, m.rienADeviner, m.hierSansTexte], ['repondre', 'pour_l_instant', true], 'Marie, membre depuis longtemps');
      const u = (await aujourdhui(J.ugo as Joueur)).etape;
      assert.deepEqual([u.rienADeviner, u.hierSansTexte], ['pour_l_instant', false], 'Ugo, entré ce matin : le premier jour');
      const z = (await aujourdhui(J.zoe as Joueur)).etape;
      assert.deepEqual([z.rienADeviner, z.hierSansTexte], ['pour_l_instant_moins_de_trois', false], 'Zoé, un cercle de deux');
    } finally {
      await base.admin.query('INSERT INTO calendrier (jour, texte_id) VALUES ($1, $2)', [hier, ligne.texte_id]);
    }
    // La ligne remise : le bandeau d'avant.
    const apres = (await aujourdhui(J.marie as Joueur)).etape;
    assert.deepEqual([apres.rienADeviner, apres.hierSansTexte], ['aujourd_hui', false]);
  });

  test('l’écran Répondre signalé : noté une fois, à sa première heure ; fermé, futur, d’entrée, inconnu ; sans cercle ; refus', async () => {
    horloge.regler(a(8, 0));
    const m = J.marie as Joueur;
    const r = await ouvrir(m);
    assert.deepEqual([r.statut, r.json.donnees], [200, { note: true }]);
    horloge.regler(a(9, 0));
    assert.deepEqual((await ouvrir(m)).json.donnees, { note: true });
    const ligne = (await base.admin.query('SELECT ouvert_le FROM repondre_ouvert WHERE joueur_id = $1 AND texte_id = $2', [m.id, 'T05'])).rows;
    assert.deepEqual(ligne.map((l) => l.ouvert_le.toISOString()), [a(8, 0).toISOString()], 'la première ouverture, seule');
    assert.deepEqual([(await ouvrir(m, 'T04')).statut, (await ouvrir(m, 'T04')).json.erreur], [409, 'texte_ferme']);
    for (const texte of ['T06', 'T01', 'T99']) assert.equal((await ouvrir(m, texte)).json.erreur, 'etape_incorrecte', texte);
    assert.equal((await ouvrir(J.tom as Joueur)).json.erreur, 'etape_incorrecte', 'sans cercle');
    for (const corps of [{}, { texte: 5 }, { texte: 'T05', autre: 1 }, { texte: 'x' }]) {
      assert.equal((await appel(m, 'POST', '/api/repondre/ouvrir', corps)).json.erreur, 'requete_invalide');
    }
    assert.equal((await demande('POST', '/api/repondre/ouvrir', { corps: { texte: 'T05' } })).json.erreur, 'non_connecte');
  });

  test('répondre : chiffrée, une seule, pour tous les cercles ; ReponseFaite et En attendant (listes fermées) ; Le Fidèle', async () => {
    horloge.regler(a(10, 0));
    const h = J.hugo as Joueur;
    const r = await repondre(h, 4, await rangDe(h, 'r1'));
    assert.equal(r.statut, 200, r.texte);
    assert.deepEqual(Object.keys(r.json.donnees).sort(), ['aujourdhui', 'enRetard']);
    assert.equal(r.json.donnees.enRetard, null);
    const e = r.json.donnees.aujourdhui.etape;
    assert.deepEqual(Object.keys(e).sort(), ['ceSoir', 'compteARebours', 'dejaJoue', 'moinsDeTrois', 'nombreDeCercles', 'phraseDuJour', 'type']);
    assert.equal(e.moinsDeTrois, false, 'Famille et Amis ont trois membres');
    assert.equal(e.nombreDeCercles, 2, 'Hugo est dans Famille et dans Amis');
    assert.equal(e.type, 'en_attendant');
    assert.equal(r.json.donnees.aujourdhui.repere.repondre, 'fait');
    // Chiffrée, liée à sa ligne : en base, ni la position ni la raison en clair ; à l'heure.
    const l = (await base.admin.query('SELECT moment, chiffre, en_retard, consentement_id FROM reponse WHERE joueur_id = $1 AND texte_id = $2',
      [h.id, 'T05'])).rows[0];
    assert.deepEqual([l.moment, l.en_retard, l.consentement_id], ['jour', false, h.consentement]);
    assert.equal(l.chiffre.length, 31);
    assert.deepEqual(dechiffrerReponse(CLE_REPONSES_TEST, h.id, 'T05', l.chiffre), { position: 4, raison: await rangDe(J.paul as Joueur, 'r1') });
    // Définitive : un renvoi, ou une autre réponse, répond `deja_repondu` et ne change rien.
    const renvoi = await repondre(h, 1, 'aucune');
    assert.deepEqual([renvoi.statut, renvoi.json.erreur], [409, 'deja_repondu']);
    assert.equal((await base.admin.query('SELECT count(*)::int AS n FROM reponse WHERE joueur_id = $1 AND texte_id = $2', [h.id, 'T05'])).rows[0].n, 1);
    // Une réponse vaut pour tous ses cercles (règle 3) : Le Fidèle avance dans Famille et dans Amis, pour la semaine du
    // texte (le dimanche 21 février).
    const fidele = (await base.admin.query<{ cercle_id: string; semaine: string; textes_repondus: number }>(
      `SELECT cs.cercle_id, cs.semaine::text, cs.textes_repondus FROM compte_semaine cs JOIN membre m ON m.id = cs.membre_id
        WHERE m.joueur_id = $1 ORDER BY cs.cercle_id`, [h.id])).rows;
    assert.deepEqual(fidele.map((x) => [x.semaine, x.textes_repondus]), [['2027-02-21', 1], ['2027-02-21', 1]]);
    assert.deepEqual(new Set(fidele.map((x) => x.cercle_id)), new Set([C.Famille?.id, C['Amis-Trace6Q2']?.id]));
    // Puis Aujourd'hui, à l'étape En attendant.
    assert.equal((await aujourdhui(h)).etape.type, 'en_attendant');
  });

  test('la phrase du jour sous ses quatre formes (R1) : arbitrage, penchant, tiraillé, neutre', async () => {
    horloge.regler(a(11, 0));
    // T05 porte sur l'égalité (pôle 0) et le mérite ; « favorable » y sert l'égalité (lot inventé : tension EM, sens 0).
    const attendues: [string, number, string | 'aucune', string][] = [
      ['marie', 4, 'r1', "Aujourd'hui, tu as fait passer l'égalité avant le mérite."],
      ['paul', 5, 'aucune', "Aujourd'hui, tu as penché vers l'égalité."],
      ['lea', 4, 'r3', "Aujourd'hui, tu as donné du poids à l'égalité comme au mérite."],
      ['ines', 3, 'r2', "Aujourd'hui, tu n'as penché ni vers l'égalité ni vers le mérite."],
    ];
    for (const [nom, position, raison, phrase] of attendues) {
      const j = J[nom] as Joueur;
      const r = await repondre(j, position, raison === 'aucune' ? 'aucune' : await rangDe(j, raison));
      assert.equal(r.statut, 200, `${nom} : ${r.texte}`);
      assert.equal(r.json.donnees.aujourdhui.etape.phraseDuJour, typographier(phrase), nom);
      assert.equal((await aujourdhui(j)).etape.phraseDuJour, typographier(phrase), nom);
    }
  });

  test('En attendant : le compte à rebours et ce qui se révèle ce soir (E1) ; « déjà joué », un groupe par cercle, jamais qui n’a pas joué (E10)', async () => {
    horloge.regler(a(11, 30));
    // Marie a répondu hier : le vote de T04 l'attend à 18h. Hugo n'avait pas répondu hier, mais il a des cartes ce jour.
    // `ceSoir` dit lequel, par la même règle que le compte à rebours (lot A, 24 décembre 2026).
    const m = await aujourdhui(J.marie as Joueur);
    assert.deepEqual([m.etape.compteARebours, m.etape.ceSoir], ['revelation', 'vote']);
    // Dans Famille, Paul et Hugo ont joué, par ordre d'arrivée ; Marie elle-même n'y est pas. Un seul cercle : un groupe.
    assert.deepEqual(m.etape.dejaJoue.map((g: any) => [g.cercle, g.visages.map((v: any) => v.pseudo)]), [['Famille', ['Paul', 'Hugo']]]);
    for (const v of m.etape.dejaJoue[0].visages) assert.deepEqual(Object.keys(v).sort(), ['id', 'pseudo', 'rond']);
    const hugo = await aujourdhui(J.hugo as Joueur);
    assert.deepEqual([hugo.etape.compteARebours, hugo.etape.ceSoir], ['nouveau_texte', null], 'ni réponse hier, ni cartes : seulement un nouveau texte');
    const manche = '7a1d1e3c-0000-4000-8000-000000000001';
    await base.admin.query('INSERT INTO manche (id, cercle_id, devineur_membre_id, jour, texte_id) SELECT $1, cercle_id, id, $2, $3 FROM membre WHERE cercle_id = $4 AND joueur_id = $5',
      [manche, JOUR, 'T04', C.Famille?.id, (J.hugo as Joueur).id]);
    await base.admin.query(`INSERT INTO carte (id, manche_id, cercle_id, ordre, auteur_membre_id, qui_et_pourquoi)
      SELECT '7a1d1e3c-0000-4000-8000-000000000002', $1, cercle_id, 1, id, false FROM membre WHERE cercle_id = $2 AND joueur_id = $3`,
    [manche, C.Famille?.id, (J.marie as Joueur).id]);
    const avecCartes = await aujourdhui(J.hugo as Joueur);
    assert.deepEqual([avecCartes.etape.compteARebours, avecCartes.etape.ceSoir], ['revelation', 'cartes'], 'des cartes dans la manche du jour');
    // Hugo est dans deux cercles : un groupe par cercle, dans l'ordre d'entrée ; dans Amis, Léa et Inès.
    assert.deepEqual(avecCartes.etape.dejaJoue.map((g: any) => [g.cercle, g.visages.map((v: any) => v.pseudo)]),
      [['Famille', ['Marie', 'Paul']], ['Amis-Trace6Q2', ['Lea', 'Ines-Trace6Q2']]]);
    // Zoé répond : personne d'autre n'a joué dans Duo, la ligne disparaît ; rien ne l'attend à 18h (1.13).
    const z = await repondre(J.zoe as Joueur, 2, 'aucune');
    assert.equal(z.statut, 200, z.texte);
    const ze = z.json.donnees.aujourdhui;
    assert.deepEqual([ze.etape.dejaJoue, ze.etape.compteARebours, ze.etape.ceSoir, ze.bandeau], [[], 'nouveau_texte', null, 'cercle_incomplet']);
    assert.ok(!JSON.stringify(ze).includes('Noe'), 'jamais qui n’a pas joué');
  });

  test('la ligne rouge : un membre d’un autre cercle ne reçoit rien ; le traceur ne passe pas', async () => {
    horloge.regler(a(12, 0));
    const m = J.marie as Joueur;
    const reponses = [await appel(m, 'GET', '/api/aujourdhui'), await ouvrir(m), await appel(m, 'POST', '/api/duree-raison', { secondes: 4 })];
    // Inès (Amis seulement) a répondu ; Ugo est dans Neuf. Rien d'eux, ni de leurs cercles, chez Marie.
    const ines = (await base.admin.query('SELECT id FROM membre WHERE joueur_id = $1', [(J.ines as Joueur).id])).rows.map((l) => l.id as string);
    const ugo = (await base.admin.query('SELECT id FROM membre WHERE joueur_id = $1', [(J.ugo as Joueur).id])).rows.map((l) => l.id as string);
    for (const r of reponses) {
      for (const v of ['Trace6Q2', C['Amis-Trace6Q2']?.id as string, C.Neuf?.id as string, ...ines, ...ugo]) assert.ok(!r.texte.includes(v), v);
    }
    assert.deepEqual(reponses[1]?.json.donnees, { note: true });
    assert.deepEqual(reponses[2]?.json.donnees, { note: true });
    // Ugo répond : sa réponse ne rend rien de Famille ni d'Amis.
    const u = await repondre(J.ugo as Joueur, 1, 'aucune');
    assert.equal(u.statut, 200, u.texte);
    for (const v of ['Marie', 'Paul', 'Hugo', 'Lea', 'Ines', C.Famille?.id as string]) assert.ok(!u.texte.includes(v), v);
  });

  test('rien avant 18h : ce que reçoit Marie est identique octet pour octet, quoi qu’ait répondu Yan (P-26, P-27)', async () => {
    horloge.regler(a(13, 0));
    const r = J.rose as Joueur;
    assert.equal((await repondre(r, 3, 'aucune')).statut, 200);
    const vu = async () => (await appel(r, 'GET', '/api/aujourdhui')).texte;
    const y = J.yan as Joueur;
    assert.equal((await repondre(y, 1, await rangDe(y, 'r3'))).statut, 200);
    const apres1 = await vu();
    await base.admin.query('DELETE FROM reponse WHERE joueur_id = $1 AND texte_id = $2', [y.id, 'T05']);
    await base.admin.query('UPDATE compte_semaine SET textes_repondus = 0 WHERE membre_id IN (SELECT id FROM membre WHERE joueur_id = $1)', [y.id]);
    assert.equal((await repondre(y, 5, await rangDe(y, 'r1'))).statut, 200);
    const apres2 = await vu();
    assert.equal(apres2, apres1);
    assert.ok(apres1.includes('"Yan"'), 'Yan a déjà joué, rien d’autre');
  });

  test('la réponse en retard jusqu’à 18h10 (règle 6, J5) ; le refus après 18h, compté une fois par joueur et par texte', async () => {
    // Noé ouvre Répondre à 17:59:59 ; à 18:00:00, l'écran ne s'ouvre plus. Il valide à 18:09:59 : prise, en retard.
    const n = J.noe as Joueur;
    horloge.regler(a(17, 59, 59));
    assert.deepEqual((await ouvrir(n)).json.donnees, { note: true });
    horloge.regler(a(18, 0, 0));
    assert.equal((await ouvrir(n)).json.erreur, 'texte_ferme');
    horloge.regler(a(18, 9, 59));
    const r = await repondre(n, 4, await rangDansT05('r1'));
    assert.equal(r.statut, 200, r.texte);
    assert.deepEqual(r.json.donnees.enRetard, { phraseDuJour: typographier("Aujourd'hui, tu as fait passer l'égalité avant le mérite.") });
    assert.equal((await base.admin.query('SELECT en_retard FROM reponse WHERE joueur_id = $1 AND texte_id = $2', [n.id, 'T05'])).rows[0].en_retard, true);
    assert.equal(await compteur('reponse_en_retard', JOUR), 1);
    // Après 18h, Aujourd'hui est celui du jour de jeu suivant : le texte T06 à répondre.
    assert.equal(r.json.donnees.aujourdhui.etape.texte.id, 'T06');
    assert.equal((await repondre(n, 3, 'aucune')).json.erreur, 'deja_repondu');
    // Ugo n'a jamais ouvert Répondre avant 18h (sa réponse de midi est retirée pour l'essai) : refusé dès 18:00:00,
    // puis à 18:00:30 et à 18:10:00 ; compté une fois.
    const u = J.ugo as Joueur;
    await base.admin.query('DELETE FROM reponse WHERE joueur_id = $1 AND texte_id = $2', [u.id, 'T05']);
    for (const quand of [a(18, 0, 0), a(18, 0, 30), a(18, 10, 0)]) {
      horloge.regler(quand);
      const x = await repondre(u, 1, 'aucune');
      assert.deepEqual([x.statut, x.json.erreur], [409, 'texte_ferme']);
    }
    assert.equal(await compteur('reponse_refusee_apres_18h', JOUR), 1);
    // La marque d'un texte refusé n'ouvre aucun droit : elle porte l'heure de la fermeture.
    const marque = (await base.admin.query('SELECT ouvert_le FROM repondre_ouvert WHERE joueur_id = $1 AND texte_id = $2', [u.id, 'T05'])).rows[0];
    assert.equal(marque.ouvert_le.toISOString(), a(18, 0).toISOString());
  });

  /** Le rang d'affichage d'une raison de T05, tel que le lot le range (après 18h, Aujourd'hui montre T06). */
  async function rangDansT05(id: string): Promise<number> {
    const t = await enTransaction(base.module('jeu'), {}, (c) => lireTexte(c, 'T05'));
    assert.ok(t);
    const r = raisonsDansLOrdre(t).find((x) => x.id === id);
    assert.ok(r);
    return r.rang;
  }

  test('la réponse en retard : sans écran Répondre avant 18h, refusée dès 18:00:00 ; avec, refusée à 18:10:00', async () => {
    // Une marque à 17:58, une validation à 18:10:00 : refusée (18:10:00 exclu), comptée une fois pour ce joueur.
    const y = J.yan as Joueur;
    await base.admin.query('DELETE FROM reponse WHERE joueur_id = $1 AND texte_id = $2', [y.id, 'T05']);
    await base.admin.query('DELETE FROM repondre_ouvert WHERE joueur_id = $1', [y.id]);
    const avant = await compteur('reponse_refusee_apres_18h', JOUR);
    horloge.regler(a(17, 58));
    assert.equal((await ouvrir(y)).statut, 200);
    horloge.regler(a(18, 10, 0));
    assert.equal((await repondre(y, 4, 'aucune')).json.erreur, 'texte_ferme');
    assert.equal((await repondre(y, 4, 'aucune')).json.erreur, 'texte_ferme');
    assert.equal(await compteur('reponse_refusee_apres_18h', JOUR), avant + 1);
    // Plus tard dans la soirée, le même refus ne compte plus ; après 4h le lendemain, plus rien ne se compte.
    horloge.regler(a(22, 0));
    assert.equal((await repondre(y, 4, 'aucune')).json.erreur, 'texte_ferme');
    assert.equal(await compteur('reponse_refusee_apres_18h', JOUR), avant + 1);
    assert.equal(finDeLaMarque(JOUR).toISOString(), instantParis('2027-02-18', 4, 0).toISOString());
  });

  test('la durée de la raison (P-40) : droit dans l’histogramme de la semaine du texte, une fois par réponse, sans joueur', async () => {
    horloge.regler(a(14, 0));
    assert.deepEqual(BORNES_DUREE.map((b) => trancheDeDuree(b - 1)), [0, 1, 2, 3, 4, 5, 6, 7, 8]);
    assert.deepEqual([trancheDeDuree(0), trancheDeDuree(119), trancheDeDuree(120), trancheDeDuree(600)], [0, 8, 9, 9]);
    const avant = await histogramme();
    const avantLignes = JSON.stringify((await base.admin.query('SELECT * FROM reponse ORDER BY joueur_id, texte_id')).rows);
    // Marie a répondu à T05 (à l'heure) : sa durée compte, une fois.
    const m = J.marie as Joueur;
    const d1 = await appel(m, 'POST', '/api/duree-raison', { secondes: 7 });
    assert.deepEqual([d1.statut, d1.json.donnees], [200, { note: true }]);
    await appel(m, 'POST', '/api/duree-raison', { secondes: 7 });
    const apres = await histogramme();
    const ligne = (h: typeof apres) => h.find((x) => x.semaine === '2027-02-21' && x.tranche === 2)?.nombre ?? 0;
    // (Marie a déjà envoyé une durée plus haut, au test de la ligne rouge : celle-là a compté, celles-ci non.)
    assert.equal(ligne(apres), ligne(avant), 'déjà comptée pour ce texte : rien de plus');
    // Paul a répondu et n'a encore rien envoyé : 7 secondes, dans la tranche [5, 10).
    assert.equal((await appel(J.paul as Joueur, 'POST', '/api/duree-raison', { secondes: 7 })).statut, 200);
    assert.equal(ligne(await histogramme()), ligne(avant) + 1);
    // Tom n'a pas de cercle : rien ne compte pour qui n'a pas répondu au texte.
    assert.equal((await appel(J.tom as Joueur, 'POST', '/api/duree-raison', { secondes: 7 })).statut, 200);
    assert.equal(ligne(await histogramme()), ligne(avant) + 1);
    // Rien d'autre n'a bougé dans les réponses, et l'histogramme ne porte ni joueur ni texte.
    assert.equal(JSON.stringify((await base.admin.query('SELECT * FROM reponse ORDER BY joueur_id, texte_id')).rows), avantLignes);
    assert.deepEqual((await base.admin.query("SELECT column_name FROM information_schema.columns WHERE table_schema = $1 AND table_name = 'histogramme_raison' ORDER BY column_name", [base.schema])).rows
      .map((l) => l.column_name), ['nombre', 'semaine', 'tranche']);
    for (const corps of [{}, { secondes: -1 }, { secondes: 601 }, { secondes: 2.5 }, { secondes: '7' }, { secondes: 7, texte: 'T05' }]) {
      assert.equal((await appel(m, 'POST', '/api/duree-raison', corps)).json.erreur, 'requete_invalide', JSON.stringify(corps));
    }
    assert.equal((await demande('POST', '/api/duree-raison', { corps: { secondes: 3 } })).json.erreur, 'non_connecte');
  });

  test('les refus de POST /api/repondre : texte d’entrée, futur, inconnu ; sans cercle ; provisoire ; sans session ; corps', async () => {
    horloge.regler(a(15, 0));
    const t = J.tom as Joueur;
    assert.equal((await repondre(t, 3, 'aucune')).json.erreur, 'etape_incorrecte', 'sans cercle');
    const m = J.marie as Joueur;
    for (const texte of ['T01', 'T06', 'T99']) assert.equal((await repondre(m, 3, 'aucune', texte)).json.erreur, 'etape_incorrecte', texte);
    for (const corps of [{}, { texte: 'T05', position: 0, raison: 1 }, { texte: 'T05', position: 6, raison: 1 }, { texte: 'T05', position: 3, raison: 5 },
      { texte: 'T05', position: 3, raison: 0 }, { texte: 'T05', position: 3, raison: 'aucun' }, { texte: 'T05', position: '3', raison: 1 },
      { texte: 'T05', position: 3, raison: 1, autre: true }, { texte: 't05', position: 3, raison: 1 }]) {
      assert.equal((await appel(m, 'POST', '/api/repondre', corps)).json.erreur, 'requete_invalide', JSON.stringify(corps));
    }
    assert.equal((await demande('POST', '/api/repondre', { corps: { texte: 'T05', position: 3, raison: 1 } })).json.erreur, 'non_connecte');
    // Une session provisoire (le défi en cours) : ni Aujourd'hui, ni Répondre.
    const provisoire = '7a1d1e3c-0000-4000-8000-0000000000aa';
    await commeJoueur(base, provisoire, (c) => c.query("INSERT INTO joueur (id, etat, cree_le) VALUES ($1, 'provisoire', now())", [provisoire]));
    const jp = await enTransaction(base.module('comptes'), {}, (c) => ouvrirSession(c, config.secretSession as Buffer, provisoire, new Date(MIDI.getTime() + 86_400_000)));
    for (const [methode, chemin, corps] of [['POST', '/api/repondre', { texte: 'T05', position: 3, raison: 1 }], ['POST', '/api/repondre/ouvrir', { texte: 'T05' }],
      ['GET', '/api/aujourdhui', undefined]] as const) {
      assert.equal((await demande(methode, chemin, { jeton: jp, ...(corps ? { corps } : {}) })).json.erreur, 'etape_incorrecte', chemin);
    }
    assert.deepEqual((await demande('POST', '/api/duree-raison', { jeton: jp, corps: { secondes: 3 } })).json.donnees, { note: true });
  });

  test('sans texte ce jour-là (avant le premier jour) : En attendant, sans phrase, « Nouveau texte dans … »', async () => {
    horloge.regler(instantParis('2027-02-13', 12, 0));
    const x = await aujourdhui(J.marie as Joueur);
    assert.deepEqual(x.etape, { type: 'en_attendant', phraseDuJour: null, compteARebours: 'nouveau_texte', ceSoir: null, moinsDeTrois: false, nombreDeCercles: 1, dejaJoue: [] });
    // Duo n'a que deux membres : un cercle de moins de trois, pas un cercle qui dort (la règle de Répondre, 1.12).
    const z = await aujourdhui(J.zoe as Joueur);
    assert.deepEqual([z.etape.type, z.etape.moinsDeTrois, z.etape.nombreDeCercles, z.bandeau], ['en_attendant', true, 1, 'cercle_incomplet']);
    assert.equal((await ouvrir(J.marie as Joueur, 'T04')).json.erreur, 'etape_incorrecte', 'pas encore ouvert');
  });

  test('les lectures ne changent rien : Répondre, En attendant', async () => {
    horloge.regler(instantParis('2027-02-18', 9, 0)); // T06 à répondre, pour tous
    const demandes = [];
    for (const j of [J.marie, J.hugo, J.zoe, J.ugo] as Joueur[]) demandes.push(['GET', '/api/aujourdhui', { jeton: await jetonDe(j) }] as const);
    const statuts = await lecturesSansEffet({ demande } as never, base, demandes);
    assert.ok(statuts.every((s) => s === 200));
    assert.equal((await repondre(J.marie as Joueur, 2, 'aucune', 'T06')).statut, 200);
    const apres = await lecturesSansEffet({ demande } as never, base, [['GET', '/api/aujourdhui', { jeton: await jetonDe(J.marie as Joueur) }]]);
    assert.deepEqual(apres, [200, 200]);
  });

  test('l’accord à revoir : une nouvelle carte qui demande un nouvel accord, rien n’est écrit (P-34)', async () => {
    horloge.regler(instantParis('2027-02-18', 10, 0));
    await base.module('proprietaire').query('INSERT INTO carte_accord (version, empreinte, nouvel_accord) VALUES (2, $1, true)', [empreinteDe('carte-v2')]);
    try {
      const r = await repondre(J.paul as Joueur, 2, 'aucune', 'T06');
      assert.deepEqual([r.statut, r.json.erreur], [409, 'accord_requis']);
      assert.equal((await base.admin.query("SELECT 1 FROM reponse WHERE joueur_id = $1 AND texte_id = 'T06'", [(J.paul as Joueur).id])).rowCount, 0);
    } finally {
      await base.admin.query('DELETE FROM carte_accord WHERE version = 2');
    }
  });

  test('le journal n’a reçu aucune valeur de joueur', () => {
    const tout = journal.join('');
    for (const j of Object.values(J)) for (const v of [j.id, j.pseudo, j.consentement]) assert.ok(!tout.includes(v), v);
    assert.ok(!tout.includes('Trace6Q2'));
  });
});

// Réglages, droits, effacement (travail 2-9 ; CONTRAT.md, 2.12 et partie 9, point 11 ; src/serveur/routes/reglages.ts),
// sur une base d'essai et par le vrai serveur HTTP, dans les deux modes de la base :
// - `GET /api/reglages` (liste fermée), `POST /api/message` ;
// - `GET /api/droits` : les trois blancs ; en ligne sans eux, `indisponible` ;
// - « Changer de pseudo » : pour tous ses cercles ; pris dans un de ses cercles, refusé (E7) ; pris ailleurs, accepté ;
// - le refus des mesures : un joueur qui refuse n'entre dans aucun total, puis y revient ;
// - « Emporter mes données » : tous les traceurs du joueur A, aucun du joueur B du même cercle (P-36) ; aucun verdict
//   avant 18h (P-26) ; aucune empreinte ni identifiant de la base ; une lecture ;
// - « Tout effacer » : le traceur introuvable ensuite (P-33, P-38), sauf ce que la carte des données garde ; l'accroche
//   des départs de Deviner (règle 4, J10) ; la révocation chez Apple contre un faux Apple (feuille confirmée, fermée,
//   Apple en panne, un autre compte Apple, un compte Google) : un échec chez Apple ne bloque jamais l'effacement ;
//   « Effacer mes réponses » en session provisoire ;
// - l'écran d'arrêt « Elenchos s'arrête le … » : dès 31 jours avant (N6 : « au moins un mois avant »), une fois ;
// - la ligne rouge : un membre d'un autre cercle ne reçoit rien ; les lectures ne changent rien ; le journal ne dit rien.
// Textes, joueurs et réponses inventés (lot inventé, jamais le vrai lot).

import assert from 'node:assert/strict';
import { generateKeyPairSync, randomUUID, verify, type KeyObject } from 'node:crypto';
import { after, before, describe, test } from 'node:test';
import { CARTE } from '../../src/base/carte.ts';
import { enTransaction } from '../../src/base/connexion.ts';
import { restesDuJoueur } from '../../src/base/effacement.ts';
import type { Aujourdhui, CarteADeviner, EtapeDeviner, FichierDonnees, Reglages } from '../../src/contrat.ts';
import type { ModeRoles } from '../../src/serveur/config.ts';
import { lireConfig } from '../../src/serveur/config.ts';
import { b64url, chiffrerReponse, deB64url, empreinteIdentite } from '../../src/serveur/crypto.ts';
import { instantParis } from '../../src/serveur/horloge.ts';
import { typographier } from '../../src/serveur/phrases.ts';
import { creerJournal } from '../../src/serveur/journal.ts';
import { creerReglages, JOURS_AVANT_LA_FIN } from '../../src/serveur/routes/reglages.ts';
import { ouvrirSession } from '../../src/serveur/sessions.ts';
import { AUDIENCE } from './aides-apple.ts';
import {
  baseDeTest, CLE_IDENTITES_TEST, CLE_REPONSES_TEST, commeJoueur, contenuPublic, MARDI_MIDI, nouveauJoueur, peupler, toutLeContenu,
  type BaseDeTest, type Joueur, type Monde,
} from './aides.ts';
import { lecturesSansEffet } from './aides-lectures.ts';
import { envDeTest, serveurDeTest, type ServeurDeTest } from './aides-serveur.ts';

const TABLES = Object.keys(CARTE);
const CLES_REGLAGES = ['carteRefusee', 'cercles', 'finDuTest', 'message', 'mesures', 'pseudo', 'voie'];
const A_PARIS = (jour: string, h: number, m = 0) => instantParis(jour, h, m);

/** La clé « Se connecter avec Apple » du test : sa partie publique vérifie le secret client que le serveur signe. */
function cleDeConnexion(): { p8: string; publique: KeyObject } {
  const { privateKey, publicKey } = generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
  return { p8: Buffer.from(privateKey.export({ type: 'pkcs8', format: 'pem' }).toString()).toString('base64'), publique: publicKey };
}

type DemandeApple = { adresse: string; champs: Record<string, string> };

/** Un faux Apple pour l'échange du code et la révocation : il rend un jeton d'identité dont « sub » est celui qu'on lui
 *  donne, et note chaque demande. `panne` : il ne répond plus. Toute autre adresse est refusée et notée. */
function fauxApple() {
  const etat = { sub: 'sub-inconnu', panne: false, revocation: 200, demandes: [] as DemandeApple[], autres: [] as string[] };
  const fetch: typeof globalThis.fetch = async (entree, init) => {
    const adresse = String(entree);
    if (!adresse.startsWith('https://appleid.apple.com/auth/')) {
      etat.autres.push(adresse);
      return new Response('', { status: 404 });
    }
    etat.demandes.push({ adresse, champs: Object.fromEntries(new URLSearchParams(String(init?.body ?? ''))) });
    if (etat.panne) throw new TypeError('fetch failed');
    if (adresse.endsWith('/auth/token')) {
      const t = Math.floor(Date.now() / 1000);
      const contenu = { iss: 'https://appleid.apple.com', aud: AUDIENCE, sub: etat.sub, iat: t, exp: t + 600 };
      const idToken = `${b64url(Buffer.from('{"alg":"RS256","kid":"k"}'))}.${b64url(Buffer.from(JSON.stringify(contenu)))}.${b64url(Buffer.from('signature'))}`;
      return new Response(JSON.stringify({ access_token: 'acces-K7', token_type: 'Bearer', expires_in: 3600, refresh_token: 'rafraichir-K7', id_token: idToken }),
        { status: 200, headers: { 'content-type': 'application/json' } });
    }
    if (adresse.endsWith('/auth/revoke')) return new Response('', { status: etat.revocation });
    return new Response('', { status: 404 });
  };
  return { fetch, etat };
}

for (const mode of ['roles', 'repli'] as ModeRoles[]) {
  describe(`Réglages, droits, effacement (2-9), mode « ${mode} »`, () => {
    let base: BaseDeTest;
    let m: Monde;
    let s: ServeurDeTest;
    const apple = fauxApple();
    const cle = cleDeConnexion();
    const sessionDe = (joueur: string, expire = new Date('2027-04-01T00:00:00Z')) => enTransaction(base.module('comptes'), {}, (c) =>
      ouvrirSession(c, s.config.secretSession as Buffer, joueur, expire));
    const lire = async (jeton: string, chemin: string) => s.demande('GET', chemin, { jeton });
    const ecrire = async (jeton: string, chemin: string, corps: unknown) => s.demande('POST', chemin, { jeton, corps });
    const reglagesDe = async (jeton: string): Promise<Reglages> => {
      const r = await lire(jeton, '/api/reglages');
      assert.equal(r.statut, 200, r.texte);
      assert.deepEqual(Object.keys(r.json.donnees).sort(), CLES_REGLAGES, 'liste fermée');
      return r.json.donnees as Reglages;
    };
    const fichierDe = async (jeton: string): Promise<{ f: FichierDonnees; json: Record<string, any> }> => {
      const r = await lire(jeton, '/api/reglages/donnees');
      assert.equal(r.statut, 200, r.texte);
      assert.deepEqual(Object.keys(r.json.donnees).sort(), ['contenu', 'nom'], 'liste fermée');
      const f = r.json.donnees as FichierDonnees;
      return { f, json: JSON.parse(f.contenu) as Record<string, any> };
    };

    before(async () => {
      base = await baseDeTest(mode);
      m = await peupler(base);
      s = await serveurDeTest(base, new Date(MARDI_MIDI), {
        CLE_REPONSES: b64url(CLE_REPONSES_TEST), CLE_IDENTITES: b64url(CLE_IDENTITES_TEST), APPLE_CLE_CONNEXION: cle.p8,
      }, { fetch: apple.fetch });
    });
    after(async () => {
      await s?.fin();
      await base?.fin();
    });

    test('`GET /api/reglages` : le pseudo, la voie, les cercles dans l’ordre d’entrée, le message, les mesures, la fin du test, la carte refusée', async () => {
      const hugo = await sessionDe(m.hugo.id);
      const r = await reglagesDe(hugo);
      assert.deepEqual(r, {
        pseudo: m.hugo.pseudo, voie: 'apple',
        cercles: [{ id: m.a.id, nom: m.a.intitule }, { id: m.b.id, nom: m.b.intitule }, { id: m.c.id, nom: m.c.intitule }],
        message: { actif: true }, mesures: { compter: true }, finDuTest: typographier('31 mars 2027'), carteRefusee: false,
      });
      // Inès a coupé le message (D-029).
      assert.deepEqual((await reglagesDe(await sessionDe(m.ines.id))).message, { actif: false });
      // Sans session, puis en session provisoire.
      assert.equal((await s.demande('GET', '/api/reglages')).json.erreur, 'non_connecte');
      const p = await provisoire('Prov-R1');
      assert.equal((await lire(p.jeton, '/api/reglages')).json.erreur, 'etape_incorrecte');
    });

    test('`POST /api/message` coupe puis rallume le message pour tous ses appareils', async () => {
      const paul = await sessionDe(m.paul.id);
      assert.deepEqual((await ecrire(paul, '/api/message', { actif: false })).json.donnees, { actif: false });
      assert.equal((await base.admin.query('SELECT 1 FROM message_coupe WHERE joueur_id = $1', [m.paul.id])).rowCount, 1);
      assert.deepEqual((await reglagesDe(paul)).message, { actif: false });
      assert.deepEqual((await ecrire(paul, '/api/message', { actif: true })).json.donnees, { actif: true });
      assert.equal((await base.admin.query('SELECT 1 FROM message_coupe WHERE joueur_id = $1', [m.paul.id])).rowCount, 0);
      assert.equal((await ecrire(paul, '/api/message', { actif: 'oui' })).json.erreur, 'requete_invalide');
    });

    test('`GET /api/droits` : les trois blancs ; en local, les crochets ; en ligne sans eux, `indisponible`', async () => {
      // Local, sans réglage : les crochets de l'annexe, comme la carte de consentement.
      assert.deepEqual((await s.demande('GET', '/api/droits')).json.donnees, { responsable: '[Prénom Nom]', prenom: '[Prénom]', contact: '[adresse e-mail]' });
      // Les réglages, et en ligne sans eux (la route directement, avec une configuration protégée).
      const route = (env: Record<string, string>) => {
        const config = lireConfig(envDeTest(env));
        const d = { pools: { jeu: base.module('jeu'), comptes: base.module('comptes'), envoi: base.module('envoi') }, config, verificateur: null,
          journal: creerJournal(() => {}), gardeDesBadges: null, estCoupe: () => false };
        const t = creerReglages(d, { avantDepart: async () => {} }).table['GET /api/droits'];
        assert.ok(t);
        return t.traiter({ maintenant: new Date(MARDI_MIDI), session: null, lecture: true }, null);
      };
      assert.deepEqual(await route({ RESPONSABLE: 'Camille Exemple', RESPONSABLE_PRENOM: 'Camille', RESPONSABLE_CONTACT: 'camille@exemple.invalid' }),
        { donnees: { responsable: 'Camille Exemple', prenom: 'Camille', contact: 'camille@exemple.invalid' } });
      assert.deepEqual(await route({ GITHUB_ACTIONS: 'true', RESPONSABLE: 'Camille Exemple' }), { erreur: 'indisponible' });
      assert.ok(lireConfig(envDeTest({ RESPONSABLE_CONTACT: 'pas une adresse' })).manquants.includes('RESPONSABLE_CONTACT'));
      assert.ok(lireConfig(envDeTest({ RESPONSABLE_PRENOM: 'a/b' })).manquants.includes('RESPONSABLE_PRENOM'));
    });

    test('« Changer de pseudo » : pour tous ses cercles ; pris dans un de ses cercles, refusé (E7) ; pris ailleurs, accepté', async () => {
      const marie = await sessionDe(m.marie.id);
      // « paul-a7q2 » : Paul, dans « Famille », sans majuscules (E7).
      assert.equal((await ecrire(marie, '/api/reglages/pseudo', { pseudo: 'paul-a7q2' })).json.erreur, 'pseudo_pris');
      assert.equal((await ecrire(marie, '/api/reglages/pseudo', { pseudo: 'a@b' })).json.erreur, 'pseudo_invalide');
      assert.equal((await ecrire(marie, '/api/reglages/pseudo', { pseudo: '' })).json.erreur, 'pseudo_invalide');
      // « Lea-B7Q2 » n'est dans aucun de ses cercles : accepté, normalisé (forme NFC, espaces resserrés).
      const r = await ecrire(marie, '/api/reglages/pseudo', { pseudo: '  Lea-B7Q2  ' });
      assert.deepEqual(r.json.donnees, { pseudo: 'Lea-B7Q2' });
      const vu = await s.demande('POST', '/api/cercle/voir', { jeton: await sessionDe(m.paul.id), corps: { cercle: m.a.id } });
      assert.ok(JSON.stringify(vu.json).includes('"Lea-B7Q2"'), 'le cercle voit le nouveau pseudo');
      assert.deepEqual(Object.keys((await ecrire(marie, '/api/reglages/pseudo', { pseudo: m.marie.pseudo })).json.donnees), ['pseudo']);
      const p = await provisoire('Prov-R2');
      assert.equal((await ecrire(p.jeton, '/api/reglages/pseudo', { pseudo: 'Autre' })).json.erreur, 'etape_incorrecte');
    });

    test('le refus des mesures : posé, plus rien n’entre dans un total ; retiré, les gestes comptent de nouveau (D-066, point 3)', async () => {
      const lea = await sessionDe(m.lea.id);
      const compteur = async () => Number((await base.admin.query<{ n: string }>(
        "SELECT coalesce(sum(nombre), 0)::text AS n FROM compteur WHERE sorte = 'cercle_pendant_deviner'")).rows[0]?.n);
      const geste = () => commeJoueur(base, m.lea.id, (c) => c.query("SELECT ajouter_compteur('cercle_pendant_deviner', '2026-10-20')"));
      const avant = await compteur();
      assert.deepEqual((await ecrire(lea, '/api/reglages/mesures', { compter: false })).json.donnees, { compter: false });
      assert.deepEqual((await reglagesDe(lea)).mesures, { compter: false });
      await geste();
      assert.equal(await compteur(), avant, 'refusé : rien n’est compté');
      assert.deepEqual((await ecrire(lea, '/api/reglages/mesures', { compter: true })).json.donnees, { compter: true });
      await geste();
      assert.equal(await compteur(), avant + 1);
      assert.equal((await ecrire(lea, '/api/reglages/mesures', { compter: 1 })).json.erreur, 'requete_invalide');
    });

    test('« Emporter mes données » : tout ce que la base garde de Hugo, rien de Marie, son proche ; aucun verdict avant 18h', async () => {
      const { f, json } = await fichierDe(await sessionDe(m.hugo.id));
      assert.equal(f.nom, 'elenchos-mes-donnees-2026-10-20.json');
      assert.deepEqual(Object.keys(json), ['format', 'prepare_le', 'lire_ce_fichier', 'compte', 'accords', 'cercles', 'departs_gardes_35_jours', 'reponses', 'devinettes',
        'miroir', 'titres', 'temperaments', 'portrait', 'phrase_de_la_semaine', 'comptes_de_la_semaine', 'defi_en_cours', 'score_de_ton_defi', 'deja_vu',
        'en_cours', 'reglages', 'appareils', 'envois_du_message', 'verrous_des_totaux']);
      // Ses traceurs.
      assert.equal(json.compte.pseudo, m.hugo.pseudo);
      assert.deepEqual(json.compte.connexion, ['Apple']);
      assert.deepEqual(json.cercles.map((c: { nom: string }) => c.nom), [m.a.intitule, m.b.intitule, m.c.intitule]);
      assert.equal(json.reponses.length, 5);
      const t04 = json.reponses.find((r: { texte: string }) => r.texte === 'Texte T04');
      const attendue = m.positions[`${m.hugo.pseudo}:T04`];
      assert.equal(t04.position, ['Très défavorable', 'Défavorable', 'Neutre', 'Favorable', 'Très favorable'][(attendue?.position ?? 1) - 1]);
      assert.deepEqual(json.titres.map((t: { titre: string }) => t.titre).sort(), ['Le Devin', 'Le Devin', 'Le Pas de Côté']);
      assert.deepEqual(json.temperaments.map((t: { temperament: string }) => t.temperament).sort(), ['Le Mesuré', 'L’Original']);
      assert.equal(json.envois_du_message.length, 1);
      assert.equal(json.appareils.length >= 1, true);
      assert.equal(json.defi_en_cours.textes_devines, 0);
      assert.equal(json.portrait.curseurs.length, 8);
      // L'en-tête explique les clés de la phrase de la semaine, juste après les comptes (Juridique, 24 décembre, mot pour mot).
      const entete = json.lire_ce_fichier as string[];
      const comptes = entete.findIndex((l) => l.startsWith(typographier('Les comptes de la semaine')));
      assert.notEqual(comptes, -1);
      assert.equal(entete[comptes + 1], typographier('« tensions_deja_annoncees » donne les tensions sur lesquelles ta phrase de la semaine a déjà dit « tu choisis le plus souvent… », encore nettes au « dimanche » indiqué. « tensions_annoncees_avant_ce_dimanche » : parmi elles, celles dites avant ce dimanche-là. Le jeu les garde pour ne pas le redire.'));
      // Une lecture gardée sans celle d'avant (écrite avant la migration de la lecture d'avant) :
      // `tensions_annoncees_avant_ce_dimanche` vaut null.
      const deMarie = (await fichierDe(await sessionDe(m.marie.id))).json.phrase_de_la_semaine;
      assert.deepEqual(Object.keys(deMarie), ['dimanche', 'tensions_deja_annoncees', 'tensions_annoncees_avant_ce_dimanche']);
      assert.equal(deMarie.tensions_annoncees_avant_ce_dimanche, null);
      // Rien de Marie, ni d'un autre : ni pseudo, ni identifiant, ni empreinte, ni jeton.
      for (const autre of [m.marie, m.paul, m.lea, m.ines]) {
        assert.ok(!f.contenu.includes(autre.pseudo), autre.pseudo);
        assert.ok(!f.contenu.includes(autre.id), autre.pseudo);
      }
      assert.doesNotMatch(f.contenu, /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/, 'aucun identifiant de la base');
      assert.doesNotMatch(f.contenu, /[0-9a-f]{40,}/, 'aucune empreinte, aucun jeton d’appareil');
      // Marie devine dans « Famille » le mardi : ses devinettes, avant 18h, sans verdict ni auteur.
      const marie = await fichierDe(await sessionDe(m.marie.id));
      assert.equal(marie.json.devinettes.length, 1);
      const d = marie.json.devinettes[0];
      assert.equal(d.revelee, false);
      assert.deepEqual(d.cartes.map((k: { pari: string; verdict: unknown }) => [k.pari, k.verdict]), [['un visage posé', null], ['un visage posé', null]]);
      assert.ok(!marie.f.contenu.includes(m.hugo.pseudo) && !marie.f.contenu.includes(m.paul.pseudo), 'jamais sur qui');
      // Un membre d'un autre cercle ne reçoit rien : Marie ne voit rien d'« Amis » ni de « Seul ».
      assert.ok(!marie.f.contenu.includes(m.b.intitule) && !marie.f.contenu.includes(m.c.intitule));
      // Une lecture, sous la seule session du joueur.
      assert.equal((await s.demande('GET', '/api/reglages/donnees')).json.erreur, 'non_connecte');
      const p = await provisoire('Prov-R3');
      assert.equal((await lire(p.jeton, '/api/reglages/donnees')).json.erreur, 'etape_incorrecte');
    });

    test('les lectures ne changent rien : réglages, droits, données, chez trois joueurs', async () => {
      const demandes = [];
      for (const j of [m.hugo, m.marie, m.ines]) {
        const jeton = await sessionDe(j.id);
        for (const chemin of ['/api/reglages', '/api/droits', '/api/reglages/donnees']) demandes.push(['GET', chemin, { jeton }] as const);
      }
      const statuts = await lecturesSansEffet(s, base, demandes);
      assert.ok(statuts.every((x) => x === 200));
    });

    test('l’écran d’arrêt « Elenchos s’arrête le … » : dès 31 jours avant (N6, D-077 point 7 : « au moins un mois avant »), une fois, pour un compte seulement', async () => {
      const paul = await sessionDe(m.paul.id);
      const fin = async () => (await lire(paul, '/api/etat')).json.donnees.finDuTest;
      // `FIN_DU_TEST` vaut le 31 mars 2027 : l'écran vient dès le 28 février, 31 jours avant, à minuit, heure de Paris.
      assert.equal(JOURS_AVANT_LA_FIN, 31);
      s.horloge.regler(A_PARIS('2027-02-27', 23, 59));
      assert.equal(await fin(), null, 'trente-deux jours avant : rien');
      s.horloge.regler(A_PARIS('2027-02-28', 0, 0));
      assert.equal(await fin(), 'mercredi 31\u00a0mars', 'trente et un jours avant : l’écran, plus d’un mois avant la fin du dernier jour');
      // Une seule fois.
      assert.deepEqual((await ecrire(paul, '/api/vu', { objet: 'fin_du_test', cercle: null })).json.donnees, { note: true });
      assert.equal(await fin(), null);
      assert.deepEqual((await ecrire(paul, '/api/vu', { objet: 'fin_du_test', cercle: null })).json.donnees, { note: true }, 'rejouée, sans effet');
      assert.equal((await ecrire(paul, '/api/vu', { objet: 'fin_du_test', cercle: m.a.id })).json.erreur, 'introuvable');
      // Un autre compte le voit encore ; un joueur provisoire, jamais.
      assert.equal((await lire(await sessionDe(m.lea.id), '/api/etat')).json.donnees.finDuTest, 'mercredi 31\u00a0mars');
      const p = await provisoire('Prov-R4', new Date('2027-04-01T00:00:00Z'));
      assert.equal((await lire(p.jeton, '/api/etat')).json.donnees.finDuTest, null);
      s.horloge.regler(new Date(MARDI_MIDI));
    });

    test('« Tout effacer » : Hugo, dans trois cercles, sans la feuille d’Apple ; ensuite, rien de lui, sauf ce que la carte des données garde', async () => {
      const hugo = await sessionDe(m.hugo.id);
      const traces = [m.hugo.pseudo, m.hugo.identite, m.hugo.session, m.hugo.consentement, m.hugo.jeton, m.c.intitule,
        ...[m.a, m.b, m.c].map((c) => c.membres.get(m.hugo.id) ?? 'absent'), m.temperaments.mesureHugo, m.temperaments.originalHugoB];
      const avant = await toutLeContenu(base, TABLES);
      for (const t of traces) assert.ok(avant.includes(t), `témoin absent avant l’effacement : ${t}`);
      const lignes = s.journal.length;
      const r = await ecrire(hugo, '/api/tout-effacer', { confirmation: 'tout-effacer', apple: null });
      assert.equal(r.statut, 200, r.texte);
      assert.deepEqual(r.json.donnees, { efface: true, voie: 'apple', revoque: false });
      const apres = await toutLeContenu(base, TABLES);
      for (const t of traces) assert.ok(!apres.includes(t), `reste : ${t}`);
      // Son identifiant n'apparaît plus qu'au journal des effacements (P-32).
      assert.equal(apres.split(m.hugo.id).length - 1, 1);
      assert.deepEqual(await restesDuJoueur(base.module('menage'), m.hugo.id), []);
      // Restent, voulus : ses titres sous « un ancien membre », sauf Le Pas de Côté ; les cartes où on l'avait posé, vides.
      const titres = await base.admin.query<{ id: string; membre_id: string | null }>('SELECT id, membre_id FROM titre WHERE id = ANY ($1::uuid[])',
        [[m.titres.devinA, m.titres.devinB, m.titres.pasDeCoteB]]);
      assert.deepEqual(new Set(titres.rows.map((t) => t.id)), new Set([m.titres.devinA, m.titres.devinB]));
      assert.ok(titres.rows.every((t) => t.membre_id === null));
      const carte = await base.admin.query('SELECT visage_membre_id, videe_par_depart FROM carte WHERE id = $1', [m.cartesA[0]]);
      assert.deepEqual(carte.rows[0], { visage_membre_id: null, videe_par_depart: true });
      // Son ancienne session ne mène plus à rien ; aucun message n'est parti au cercle ; Apple n'a rien reçu.
      assert.equal((await lire(hugo, '/api/etat')).json.donnees.session, 'aucune');
      assert.equal((await lire(hugo, '/api/reglages')).json.erreur, 'non_connecte');
      assert.equal(apple.etat.demandes.length, 0);
      const journal = s.journal.slice(lignes).join('\n');
      assert.match(journal, /"evenement":"effacement","detail":"compte efface"/);
      for (const t of traces) assert.ok(!journal.includes(t), `le journal dit : ${t}`);
      // Rejouée avec la même session : `non_connecte`, rien de plus.
      assert.equal((await ecrire(hugo, '/api/tout-effacer', { confirmation: 'tout-effacer', apple: null })).json.erreur, 'non_connecte');
    });

    test('« Tout effacer » d’un compte Apple qui confirme dans la feuille d’Apple : l’effacement, puis la révocation chez Apple', async () => {
      const j = await compteApple('Apple-R5', 'sub.apple.r5');
      apple.etat.demandes = [];
      apple.etat.sub = 'sub.apple.r5';
      const r = await ecrire(j.jeton, '/api/tout-effacer', { confirmation: 'tout-effacer', apple: { codeAutorisation: 'code.apple-r5' } });
      assert.deepEqual(r.json.donnees, { efface: true, voie: 'apple', revoque: true });
      assert.equal((await base.admin.query('SELECT 1 FROM joueur WHERE id = $1', [j.id])).rowCount, 0, 'effacé');
      // L'échange du code, puis la révocation du jeton de rafraîchissement, avec le secret client signé par la clé.
      assert.deepEqual(apple.etat.demandes.map((d) => d.adresse), ['https://appleid.apple.com/auth/token', 'https://appleid.apple.com/auth/revoke']);
      const [echange, revocation] = apple.etat.demandes as [DemandeApple, DemandeApple];
      assert.deepEqual({ ...echange.champs, client_secret: '…' },
        { client_id: AUDIENCE, client_secret: '…', code: 'code.apple-r5', grant_type: 'authorization_code' });
      assert.deepEqual({ ...revocation.champs, client_secret: '…' },
        { client_id: AUDIENCE, client_secret: '…', token: 'rafraichir-K7', token_type_hint: 'refresh_token' });
      const [h, c, sig] = (echange.champs.client_secret ?? '').split('.') as [string, string, string];
      assert.deepEqual(JSON.parse(deB64url(h).toString()), { kid: 'CLECNX1234', typ: 'JWT', alg: 'ES256' });
      const contenu = JSON.parse(deB64url(c).toString()) as Record<string, unknown>;
      assert.deepEqual([contenu.iss, contenu.aud, contenu.sub], ['EQUIPE1234', 'https://appleid.apple.com', AUDIENCE]);
      assert.ok((contenu.exp as number) - (contenu.iat as number) <= 300);
      assert.ok(verify('sha256', Buffer.from(`${h}.${c}`), { key: cle.publique, dsaEncoding: 'ieee-p1363' }, deB64url(sig)), 'signé par la clé de connexion');
      assert.match(s.journal.join('\n'), /"detail":"revocation faite"/);
      assert.ok(!s.journal.join('\n').includes('code.apple-r5') && !s.journal.join('\n').includes('rafraichir-K7'));
    });

    test('un échec chez Apple ne bloque jamais l’effacement : Apple en panne, révocation refusée, un autre compte Apple, un compte Google', async () => {
      const cas: [string, () => void, string][] = [
        ['Panne-R6', () => { apple.etat.panne = true; }, 'injoignable'],
        ['Refus-R6', () => { apple.etat.panne = false; apple.etat.revocation = 400; }, 'revocation_refusee'],
        ['Autre-R6', () => { apple.etat.revocation = 200; apple.etat.sub = 'sub.d.un.autre'; }, 'autre_compte'],
      ];
      for (const [pseudo, regler, raison] of cas) {
        const j = await compteApple(pseudo, `sub.${pseudo.toLowerCase()}`);
        apple.etat.sub = `sub.${pseudo.toLowerCase()}`;
        apple.etat.demandes = [];
        regler();
        const lignes = s.journal.length;
        const r = await ecrire(j.jeton, '/api/tout-effacer', { confirmation: 'tout-effacer', apple: { codeAutorisation: 'code-r6' } });
        assert.deepEqual(r.json.donnees, { efface: true, voie: 'apple', revoque: false }, pseudo);
        assert.equal((await base.admin.query('SELECT 1 FROM joueur WHERE id = $1', [j.id])).rowCount, 0, `${pseudo} effacé`);
        assert.ok(s.journal.slice(lignes).includes(`{"evenement":"effacement","erreur":"${raison}","detail":"revocation echouee"}\n`), pseudo);
        if (raison === 'autre_compte') assert.deepEqual(apple.etat.demandes.map((d) => d.adresse), ['https://appleid.apple.com/auth/token'], 'jamais révoqué');
      }
      apple.etat.panne = false;
      apple.etat.revocation = 200;
      // Un compte Google : le code n'est jamais échangé ; aucune demande ne part chez Google pendant le test (D-061).
      const g = await compteApple('Google-R6', 'sub.google', 'google');
      apple.etat.demandes = [];
      const r = await ecrire(g.jeton, '/api/tout-effacer', { confirmation: 'tout-effacer', apple: { codeAutorisation: 'code-g' } });
      assert.deepEqual(r.json.donnees, { efface: true, voie: 'google', revoque: false });
      assert.deepEqual([apple.etat.demandes, apple.etat.autres], [[], []]);
      // Une demande mal formée : refusée avant tout effacement.
      const k = await compteApple('Forme-R6', 'sub.forme');
      for (const corps of [{ confirmation: 'oui', apple: null }, { confirmation: 'tout-effacer' }, { confirmation: 'tout-effacer', apple: { codeAutorisation: '' } },
        { confirmation: 'tout-effacer', apple: { codeAutorisation: 'a b' } }, { confirmation: 'tout-effacer', apple: 'code' }]) {
        assert.equal((await ecrire(k.jeton, '/api/tout-effacer', corps)).json.erreur, 'requete_invalide', JSON.stringify(corps));
      }
      assert.equal((await base.admin.query('SELECT 1 FROM joueur WHERE id = $1', [k.id])).rowCount, 1);
    });

    test('« Effacer mes réponses » en session provisoire : le joueur, ses réponses et son score partent ; le lien reste servi', async () => {
      const p = await provisoire('Prov-R7');
      const lignes = s.journal.length;
      const r = await ecrire(p.jeton, '/api/tout-effacer', { confirmation: 'tout-effacer', apple: { codeAutorisation: 'code-p' } });
      assert.deepEqual(r.json.donnees, { efface: true, voie: null, revoque: false });
      assert.equal((await base.admin.query('SELECT 1 FROM joueur WHERE id = $1', [p.id])).rowCount, 0);
      assert.equal((await base.admin.query('SELECT 1 FROM reponse WHERE joueur_id = $1', [p.id])).rowCount, 0);
      const lien = await base.admin.query('SELECT invite_joueur_id, lie_le IS NOT NULL AS servi, score_entree FROM invitation WHERE id = $1', [p.invitation]);
      assert.deepEqual(lien.rows[0], { invite_joueur_id: null, servi: true, score_entree: null });
      assert.match(s.journal.slice(lignes).join('\n'), /"detail":"provisoire efface"/);
      assert.deepEqual(await restesDuJoueur(base.module('menage'), p.id), []);
    });

    // --- Les joueurs que les tests ajoutent au monde -------------------------------------------------------------

    /** Un compte, sa voie et l'empreinte de son identité comme la connexion la calcule (clé des identités du test). */
    async function compteApple(pseudo: string, sub: string, voie: 'apple' | 'google' = 'apple'): Promise<Joueur & { jeton: string }> {
      const j = await nouveauJoueur(base, pseudo, pseudo.charAt(0));
      await base.admin.query('UPDATE identite SET voie = $2, empreinte = $3 WHERE joueur_id = $1',
        [j.id, voie, empreinteIdentite(CLE_IDENTITES_TEST, 'identite', `${voie}:${sub}`)]);
      return { ...j, jeton: await sessionDe(j.id) };
    }

    /** Un joueur provisoire au bout de son défi dans « Famille » : son accord, ses trois réponses, le lien de Marie lié à
     *  lui avec son score. */
    async function provisoire(pseudo: string, expire?: Date): Promise<{ id: string; jeton: string; invitation: string }> {
      const id = randomUUID();
      const consentement = randomUUID();
      const invitation = randomUUID();
      await commeJoueur(base, m.marie.id, (c) => c.query(
        `INSERT INTO invitation (id, sorte, empreinte_jeton, cercle_id, invitant_membre_id, accord_invitant_version, accord_invitant_le, expire_le)
         VALUES ($1, 'invite', $2, $3, $4, 1, now(), now() + interval '7 days')`,
        [invitation, randomUUID().replace(/-/g, '').padEnd(64, '0'), m.a.id, m.a.membres.get(m.marie.id)]));
      await commeJoueur(base, id, async (c) => {
        await c.query("INSERT INTO joueur (id, etat, cree_le) VALUES ($1, 'provisoire', now())", [id]);
        await c.query("INSERT INTO consentement (id, joueur_id, version, donne_le, quinze_ans_et_plus) VALUES ($1, $2, 1, '2026-10-01T08:00:00Z', true)",
          [consentement, id]);
        await c.query('UPDATE joueur SET pseudo = $2, pseudo_comparaison = $3 WHERE id = $1', [id, pseudo, pseudo.toLowerCase()]);
        for (const t of ['T01', 'T02', 'T03']) {
          await c.query("INSERT INTO reponse (joueur_id, texte_id, moment, chiffre, consentement_id) VALUES ($1, $2, 'entree', $3, $4)",
            [id, t, chiffrerReponse(CLE_REPONSES_TEST, id, t, { position: 2, raison: 1 }), consentement]);
        }
      });
      await base.admin.query('UPDATE invitation SET invite_joueur_id = $2, lie_le = now(), score_entree = 2 WHERE id = $1', [invitation, id]);
      return { id, jeton: await sessionDe(id, expire ?? new Date('2026-10-27T00:00:00Z')), invitation };
    }
  });
}

// ------------------------------------------------------------------------------------------------------------------
// L'accroche des départs, par le vrai chemin : Marie se trompe deux fois sur une manche du mercredi, puis Hugo efface
// tout avant 18h. Ses deux cartes (celle dont il est l'auteur, celle où il était posé) sortent des comptes de Marie
// (règle 4, J10) ; la carte vidée se repose.

describe('« Tout effacer » et la journée en cours : l’accroche des départs de Deviner (règle 4)', () => {
  let base: BaseDeTest;
  let s: ServeurDeTest;
  const FAMILLE = '00000000-0000-4000-8000-00000000fa29';
  const J: Record<string, Joueur> = {};
  const membres = new Map<string, string>(); // nom → membre
  const nomDe = new Map<string, string>(); // membre → nom
  const jetons = new Map<string, string>();
  const MERCREDI = '2026-10-21';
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
  const comptes = async () => (await base.admin.query<{ points: number; erreurs_faites: number; passes_faites: number }>(
    "SELECT points, erreurs_faites, passes_faites FROM compte_semaine WHERE membre_id = $1 AND semaine = '2026-10-25'", [membres.get('Marie')])).rows[0]
    ?? { points: 0, erreurs_faites: 0, passes_faites: 0 };

  before(async () => {
    base = await baseDeTest('roles');
    await contenuPublic(base);
    for (const [nom, rond] of [['Marie', 'M'], ['Paul', 'P'], ['Hugo', 'H']] as const) J[nom] = await nouveauJoueur(base, `${nom}-R8`, rond);
    await base.admin.query("INSERT INTO cercle (id, intitule, entree_1, entree_2, entree_3) VALUES ($1, 'Famille-R8', 'T01', 'T02', 'T03')", [FAMILLE]);
    for (const [i, nom] of ['Marie', 'Paul', 'Hugo'].entries()) {
      const r = await base.admin.query<{ id: string }>(`INSERT INTO membre (id, cercle_id, joueur_id, rond, createur, arrive_le)
        VALUES (gen_random_uuid(), $1, $2, $3, $4, $5) RETURNING id`, [FAMILLE, (J[nom] as Joueur).id, (J[nom] as Joueur).rond, i === 0,
        new Date(Date.UTC(2026, 9, 5, 8, 0, i))]);
      membres.set(nom, (r.rows[0] as { id: string }).id);
      nomDe.set((r.rows[0] as { id: string }).id, nom);
    }
    // Les réponses au texte du mardi (T05), que Marie devine le mercredi.
    for (const [nom, r] of [['Marie', { position: 3, raison: 2 }], ['Paul', { position: 4, raison: 1 }], ['Hugo', { position: 2, raison: 3 }]] as const) {
      const j = J[nom] as Joueur;
      await base.admin.query("INSERT INTO reponse (joueur_id, texte_id, moment, chiffre, consentement_id) VALUES ($1, 'T05', 'jour', $2, $3)",
        [j.id, chiffrerReponse(CLE_REPONSES_TEST, j.id, 'T05', r), j.consentement]);
    }
    s = await serveurDeTest(base, A_PARIS(MERCREDI, 10), { CLE_REPONSES: b64url(CLE_REPONSES_TEST), CLE_IDENTITES: b64url(CLE_IDENTITES_TEST) });
  });
  after(async () => {
    await s?.fin();
    await base?.fin();
  });

  test('avant 18h, les deux erreurs de Marie partent avec Hugo ; la carte vidée se repose et compte de nouveau', async () => {
    const a = (await geste('Marie', '/api/deviner/ouvrir', { cercle: FAMILLE })) as Aujourdhui;
    const e = a.etape as Extract<EtapeDeviner, { ouverte: true }>;
    assert.equal(e.type, 'deviner');
    assert.equal(e.cartes.length, 2);
    const auteurs = new Map((await base.admin.query<{ id: string; auteur: string }>('SELECT id, auteur_membre_id AS auteur FROM carte WHERE id = ANY ($1::uuid[])',
      [e.cartes.map((k) => k.id)])).rows.map((l) => [nomDe.get(l.auteur), l.id]));
    const carteDe = (nom: string) => e.cartes.find((k) => k.id === auteurs.get(nom)) as CarteADeviner;
    // Deux erreurs : Hugo posé sur la carte de Paul, Paul sur celle de Hugo.
    await geste('Marie', '/api/deviner/poser', { carte: carteDe('Paul').id, visage: membres.get('Hugo') });
    await geste('Marie', '/api/deviner/poser', { carte: carteDe('Hugo').id, visage: membres.get('Paul') });
    const avant = await comptes();
    assert.equal(avant.erreurs_faites, 2);
    // Hugo efface tout, à 11h.
    s.horloge.regler(A_PARIS(MERCREDI, 11));
    const r = await s.demande('POST', '/api/tout-effacer', { jeton: await jeton('Hugo'), corps: { confirmation: 'tout-effacer', apple: null } });
    assert.deepEqual(r.json.donnees, { efface: true, voie: 'apple', revoque: false });
    const apres = await comptes();
    assert.deepEqual([apres.points - avant.points, apres.erreurs_faites - avant.erreurs_faites, apres.passes_faites - avant.passes_faites], [0, -2, 0],
      'les deux erreurs partent ; la carte vidée n’est pas une passe');
    const videe = await base.admin.query('SELECT visage_membre_id, videe_par_depart FROM carte WHERE id = $1', [carteDe('Paul').id]);
    assert.deepEqual(videe.rows[0], { visage_membre_id: null, videe_par_depart: true });
    assert.equal((await base.admin.query('SELECT 1 FROM carte WHERE id = $1', [carteDe('Hugo').id])).rowCount, 0, 'sa carte part avec lui');
    // La carte vidée se repose, juste cette fois, et compte.
    await geste('Marie', '/api/deviner/poser', { carte: carteDe('Paul').id, visage: membres.get('Paul') });
    const fin = await comptes();
    assert.deepEqual([fin.points - avant.points, fin.erreurs_faites - avant.erreurs_faites], [1, -2]);
  });
});

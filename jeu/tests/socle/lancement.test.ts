// La sortie sur l'App Store (D-075), sur une base d'essai : le lot de lancement, son allongement, son épuisement, et
// les chemins du lendemain avec les réglages de production (CONTAINER posé). Aucun texte d'un lot : le lot inventé
// (outils/lot-invente.ts), coupé par `lotDeLancement`.
//
// - Premier jour le mardi 22 décembre 2026 : le lot de lancement (3 textes d'entrée, 7 du jour) s'importe le matin ; le
//   premier texte du jour s'ouvre à 18h ; un allongement qui reprend les jours servis à l'identique passe, un
//   allongement qui en change un est refusé ; le lot complet, sans la clé, passe ensuite.
// - Premier jour le lundi 21 : le tout premier import, le mardi matin, a déjà un jour ouvert (permis : calendrier vide) ;
//   en réglages de production, le porteur crée son cercle le mardi à 10h et répond aussitôt au premier texte du jour
//   (D-077, point 4 : PREMIER_JOUR est la veille du jour de la première installation ; pas-à-pas, 3.7).
// - Le lot épuisé : plus aucun jour à servir ; le soir sans texte, pas de message de 18h, une ligne au journal ; moins
//   de sept jours à servir, une ligne par jour ; un allongement arrivé en retard saute les jours ouverts restés vides.
// - Les réglages de production : le porteur entre par un lien de créateur (le défi, son compte Apple, son cercle) ; le
//   relecteur d'Apple, par le lien de relecture (le cercle de démonstration, ses cartes le lendemain) ; les voies Apple et
//   Google ouvertes, l'e-mail fermé ; sans FIN_DU_TEST, aucune date de fin ; le lot épuisé, aucun écran cassé.

import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import http from 'node:http';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, describe, test } from 'node:test';
import type pg from 'pg';
import { MESSAGES_18H_SANS_TEXTE, type FichierTextes, type MessageApns } from '../../src/contrat.ts';
import { enTransaction } from '../../src/base/connexion.ts';
import type { EnvoyeurApns, ResultatApns } from '../../src/serveur/apns.ts';
import { composerLaCarte, enregistrerLaCarte } from '../../src/serveur/accord.ts';
import { empreinteDuTexte } from '../../src/serveur/controles-textes.ts';
import { b64url } from '../../src/serveur/crypto.ts';
import { PERSONNAGES } from '../../src/serveur/demonstration.ts';
import { horlogeReglable, instantParis } from '../../src/serveur/horloge.ts';
import { creerJournal } from '../../src/serveur/journal.ts';
import { creerPages } from '../../src/serveur/pages.ts';
import { creerPlanificateur, type CeQuiAttend } from '../../src/serveur/planificateur.ts';
import { creerServeur } from '../../src/serveur/serveur.ts';
import {
  importerAuDemarrage, importerLot, JOURS_D_AVANCE, joursAServir, lireReglagesTextes, soirsAutour, texteSOuvreLe, type ResultatImport,
} from '../../src/serveur/textes.ts';
import { annonceDuSoirVide } from '../../src/serveur/routes/aujourdhui.ts';
import { fabriquerLienDeCreateur } from '../../outils/lien-createur.ts';
import { fabriquerLienDeRelecture } from '../../outils/lien-relecture.ts';
import { lotDeLancement, lotInvente } from '../../outils/lot-invente.ts';
import { baseDeTest, CLE_REPONSES_TEST, peupler, JOURS, type BaseDeTest } from './aides.ts';
import { contenuJuste, jetonApple } from './aides-apple.ts';
import { CLE_APPLE, serveurDeTest, verificateurEtDefi, type ServeurDeTest } from './aides-serveur.ts';

const P = '2026-12-22'; // mardi
const COMPLET = lotInvente({ jours: 63, premierJour: P });
const L7 = lotDeLancement(COMPLET, 7);
const L20 = lotDeLancement(COMPLET, 20);
const MARDI_10H = instantParis('2026-12-22', 10, 0);
const octets = (l: FichierTextes) => Buffer.from(JSON.stringify(l));

function muter(lot: FichierTextes, f: (l: any) => void): FichierTextes {
  const copie = structuredClone(lot) as any;
  f(copie);
  for (const t of copie.textes) t.empreinte = empreinteDuTexte(t);
  return copie as FichierTextes;
}

function outilsDeBase(base: () => BaseDeTest) {
  const importer = (lot: FichierTextes, maintenant: Date, premierJour = P): Promise<ResultatImport> =>
    importerLot(base().module('proprietaire'), { octets: octets(lot), confirmations: new Set(), premierJour, maintenant, enLigne: false });
  const calendrier = async () => (await base().admin.query<{ jour: string; id: string }>(
    'SELECT jour::text AS jour, texte_id AS id FROM calendrier ORDER BY jour')).rows;
  const lignesDe = async (ids: string[]) => JSON.stringify((await base().admin.query(
    'SELECT * FROM texte WHERE id = ANY($1::text[]) ORDER BY id', [ids])).rows);
  const commeLeJeu = <T>(f: (c: pg.PoolClient) => Promise<T>) => enTransaction(base().module('jeu'), {}, f, { lectureSeule: true });
  return { importer, calendrier, lignesDe, commeLeJeu };
}

describe('le lot de lancement, premier jour le mardi 22 décembre (D-075)', () => {
  let base: BaseDeTest;
  const { importer, calendrier, lignesDe, commeLeJeu } = outilsDeBase(() => base);
  before(async () => { base = await baseDeTest('roles'); });
  after(async () => { await base?.fin(); });

  test('importé le mardi à 10h : 10 textes, les jours de jeu du 23 au 29 ; le premier texte s’ouvre le mardi à 18h', async () => {
    const r = await importer(L7, MARDI_10H);
    assert.equal(r.issue, 'importe');
    if (r.issue === 'importe') assert.deepEqual([r.textes, r.calendrier, r.sautes], [10, 7, 0]);
    const cal = await calendrier();
    assert.deepEqual(cal.map((l) => l.jour), ['2026-12-23', '2026-12-24', '2026-12-25', '2026-12-26', '2026-12-27', '2026-12-28', '2026-12-29']);
    assert.equal(cal[0]?.id, 'T04');
    assert.equal(await commeLeJeu((c) => joursAServir(c, MARDI_10H)), 7);
    assert.equal(await commeLeJeu((c) => joursAServir(c, instantParis('2026-12-22', 18, 0))), 6);
    assert.equal(await commeLeJeu((c) => texteSOuvreLe(c, '2026-12-22')), true, 'le premier texte, mardi 18h');
    assert.equal(await commeLeJeu((c) => texteSOuvreLe(c, '2026-12-28')), true);
    assert.equal(await commeLeJeu((c) => texteSOuvreLe(c, '2026-12-29')), false, 'après le dernier jour, rien');
    assert.equal((await importer(L7, instantParis('2026-12-22', 12, 0))).issue, 'inchange', 'relancé, rien ne change');
  });

  test('allongé le samedi 26 : les jours servis restent intacts, 13 jours de plus ; un jour servi changé est refusé', async () => {
    const samedi = instantParis('2026-12-26', 10, 0); // ouverts : les textes d'entrée et ceux du 23 au 26 (T04 à T07)
    const ouverts = ['T01', 'T02', 'T03', 'T04', 'T05', 'T06', 'T07'];
    const avant = await lignesDe(ouverts);
    const calAvant = (await calendrier()).slice(0, 4);
    const change = muter(L20, (l) => { l.textes.find((t: any) => t.id === 'T05').lignes[0] = 'Une ligne changée après coup.'; });
    const refus = await importer(change, samedi);
    assert.equal(refus.issue, 'refuse');
    if (refus.issue === 'refuse') assert.deepEqual([refus.controle, refus.motif], ['C30', 'texte ouvert changé sans erratum']);
    const r = await importer(L20, samedi);
    assert.equal(r.issue, 'importe');
    if (r.issue === 'importe') assert.deepEqual([r.calendrier, r.sautes], [13, 0]);
    assert.equal(await lignesDe(ouverts), avant, 'les textes déjà ouverts, octet pour octet');
    const cal = await calendrier();
    assert.equal(cal.length, 20);
    assert.deepEqual(cal.slice(0, 4), calAvant);
    assert.equal(cal.at(-1)?.jour, '2027-01-11');
    // Puis le lot complet, sans la clé : 63 jours, 3 textes de réserve.
    const lundi = instantParis('2026-12-28', 10, 0);
    const complet = await importer(COMPLET, lundi);
    assert.equal(complet.issue, 'importe');
    assert.equal((await calendrier()).length, 63);
    assert.equal(await lignesDe(ouverts), avant);
    // Lundi 28 à 10h, six jours déjà ouverts (du 23 au 28 : le texte du 28 s'est ouvert le 27 à 18h).
    assert.equal(await commeLeJeu((c) => joursAServir(c, lundi)), 63 - 6);
  });
});

describe('premier jour le lundi 21 : le tout premier import, le mardi matin, a déjà un jour ouvert', () => {
  let base: BaseDeTest;
  const { importer, calendrier, commeLeJeu } = outilsDeBase(() => base);
  before(async () => { base = await baseDeTest('roles'); });
  after(async () => { await base?.fin(); });

  test('permis au tout premier import (calendrier vide) : le texte du 22, ouvert depuis lundi 18h, se répond le mardi', async () => {
    const lundi = lotDeLancement(lotInvente({ jours: 63, premierJour: '2026-12-21' }), 7);
    const huit = instantParis('2026-12-22', 8, 0);
    const r = await importer(lundi, huit, '2026-12-21');
    assert.equal(r.issue, 'importe');
    if (r.issue === 'importe') assert.equal(r.sautes, 0);
    assert.deepEqual((await calendrier())[0], { jour: '2026-12-22', id: 'T04' });
    assert.equal(await commeLeJeu((c) => joursAServir(c, huit)), 6);
  });
});

// D-077, point 4 (pas-à-pas, 3.7) : PREMIER_JOUR est la veille du jour de la première installation, pour que le
// porteur réponde au premier texte dès qu'il a créé son cercle. Ici, en réglages de production, le mardi 22 à 10h.
describe('premier jour le lundi 21, en production : le porteur crée son cercle le mardi matin et répond aussitôt au premier texte', () => {
  let base: BaseDeTest;
  let s: ServeurDeTest;
  const LUNDI = '2026-12-21';
  const RESPONSABLE = 'Prénom Nom-S6';
  const appel = (jeton: string | null, methode: 'GET' | 'POST', chemin: string, corps?: unknown) =>
    s.demande(methode, chemin, { ...(jeton ? { jeton } : {}), ...(corps === undefined ? {} : { corps }), entetes: { 'x-forwarded-proto': 'https' } });

  before(async () => {
    base = await baseDeTest('roles');
    const lot = lotDeLancement(lotInvente({ jours: 63, premierJour: LUNDI }), 7);
    const r = await importerLot(base.module('proprietaire'), {
      octets: octets(lot), confirmations: new Set(), premierJour: LUNDI, maintenant: instantParis('2026-12-22', 9, 30), enLigne: false });
    assert.equal(r.issue, 'importe');
    await enregistrerLaCarte(base.module('proprietaire'), composerLaCarte(RESPONSABLE));
    s = await serveurDeTest(base, MARDI_10H, {
      CONTAINER: 'web-1', FIN_DU_TEST: undefined, COMPTE_PORTEUR: undefined, VOIE_EMAIL: undefined,
      RESPONSABLE, RESPONSABLE_PRENOM: 'Prénom-S6', RESPONSABLE_CONTACT: 'contact-s6@exemple.invalid',
      CLE_REPONSES: b64url(CLE_REPONSES_TEST),
    });
  });
  after(async () => {
    await s?.fin();
    await base?.fin();
  });

  test('« Créer mon cercle », le défi, le compte Apple, le cercle, puis la réponse au texte du jour, ouvert depuis lundi 18h', async () => {
    const lien = (await appel(null, 'POST', '/api/creer')).json.donnees.jeton as string;
    assert.equal((await appel(null, 'POST', '/api/lien', { jeton: lien })).json.donnees.mode, 'createur');
    const carte = (await appel(null, 'GET', '/api/accord')).json.donnees;
    assert.equal(carte.paragraphes[2], `Elenchos est publié à titre personnel par ${RESPONSABLE}.`);
    const a = await appel(null, 'POST', '/api/accord', { version: carte.version, empreinte: carte.empreinte, quinzeAnsEtPlus: true, jeton: lien });
    assert.equal(a.statut, 200, a.texte);
    const provisoire = a.json.donnees.jeton as string;
    for (const t of ['T01', 'T02', 'T03']) {
      const r = await appel(provisoire, 'POST', '/api/entree/repondre', { texte: t, reponse: { position: 2, raison: 1 }, pari: null, jeton: null });
      assert.equal(r.statut, 200, r.texte);
    }
    assert.equal((await appel(provisoire, 'POST', '/api/compte/pseudo', { pseudo: 'Porteur-S6' })).statut, 200);
    const { verificateur, defi } = verificateurEtDefi();
    const d = await appel(provisoire, 'POST', '/api/connexion/debut', { voie: 'apple', but: 'creation', defi });
    assert.equal(d.statut, 200, d.texte);
    const c = await appel(provisoire, 'POST', '/api/connexion/apple', {
      jetonIdentite: jetonApple(CLE_APPLE, contenuJuste(s.horloge.maintenant(), d.json.donnees.nonce, 'sub.porteur.s6.0001')), verificateur });
    assert.equal(c.json.donnees?.etat, 'connecte', c.texte);
    const porteur = c.json.donnees.jeton as string;
    assert.equal((await appel(porteur, 'POST', '/api/cercle', { nom: 'Famille-S6' })).statut, 200);

    // Le mardi à 10h : le texte du jour de jeu du 22 (T04), ouvert depuis lundi 18h, attend sa réponse.
    const matin = (await appel(porteur, 'GET', '/api/aujourdhui')).json.donnees;
    assert.equal(matin.etape.type, 'repondre', JSON.stringify(matin.etape));
    assert.equal(matin.etape.texte.id, 'T04');
    assert.equal((await appel(porteur, 'POST', '/api/repondre/ouvrir', { texte: 'T04' })).statut, 200);
    const r = await appel(porteur, 'POST', '/api/repondre', { texte: 'T04', position: 2, raison: 1 });
    assert.equal(r.statut, 200, r.texte);
    assert.equal(r.json.donnees.enRetard, null);

    // Le mardi à 18h05 : le texte suivant (T05) s'est ouvert, comme chaque soir.
    s.horloge.regler(instantParis('2026-12-22', 18, 5));
    const soir = (await appel(porteur, 'GET', '/api/aujourdhui')).json.donnees;
    assert.equal(soir.etape.type, 'repondre', JSON.stringify(soir.etape));
    assert.equal(soir.etape.texte.id, 'T05');
  });
});

describe('le lot épuisé, puis allongé en retard (D-075)', () => {
  let base: BaseDeTest;
  const { importer, calendrier, commeLeJeu } = outilsDeBase(() => base);
  before(async () => { base = await baseDeTest('roles'); });
  after(async () => { await base?.fin(); });

  test('plus rien à servir après le 29 ; l’allongement du jeudi 31 saute le 30 et le 31, ouverts et vides, et le 1er janvier, annoncé vide ce soir-là (D-198 point 7) ; le 2 janvier reprend', async () => {
    assert.equal((await importer(L7, MARDI_10H)).issue, 'importe');
    const mardi29 = instantParis('2026-12-29', 18, 30);
    assert.equal(await commeLeJeu((c) => joursAServir(c, mardi29)), 0);
    const jeudi = instantParis('2026-12-31', 10, 0);
    const r = await importer(L20, jeudi);
    assert.equal(r.issue, 'importe');
    if (r.issue === 'importe') assert.equal(r.sautes, 3);
    const cal = await calendrier();
    const jours = cal.map((l) => l.jour);
    assert.ok(!jours.includes('2026-12-30') && !jours.includes('2026-12-31'), 'les deux jours ouverts restent vides');
    // Le jeudi 31 à 10h, l'écran dit depuis la veille à 18h « Pas de nouveau texte à 18h. » : le soir du 31 (la ligne du
    // 1er janvier) est figé vide, son texte est sauté ; le soir du 1er janvier, qui n'a pas été annoncé, reçoit le sien.
    assert.ok(!jours.includes('2027-01-01'), 'le soir annoncé vide le reste');
    assert.ok(jours.includes('2026-12-29'));
    assert.deepEqual(cal.find((l) => l.jour === '2027-01-02'), { jour: '2027-01-02', id: 'T14' }, 'rang 11 : le jour de jeu du 2 janvier');
    assert.equal(cal.length, 17);
    // Le texte d'un jour sauté est rangé, jamais servi.
    assert.equal((await base.admin.query("SELECT 1 FROM texte WHERE id IN ('T11', 'T12', 'T13')")).rowCount, 3);
    assert.equal(await commeLeJeu((c) => texteSOuvreLe(c, '2026-12-31')), false, 'aucun texte ne s’ouvre le 31 à 18h');
    assert.equal(await commeLeJeu((c) => texteSOuvreLe(c, '2027-01-01')), true, 'le texte du 2 janvier s’ouvre le 1er à 18h');
    const relance = await importer(L20, instantParis('2026-12-31', 11, 0));
    assert.equal(relance.issue, 'inchange');
    if (relance.issue === 'inchange') assert.equal(relance.sautes, 3);
  });

  test('l’import au démarrage dit les jours sautés au journal, par leur nombre seulement', async () => {
    const dossier = mkdtempSync(join(tmpdir(), 'backend-lancement-'));
    try {
      const lignes: string[] = [];
      const fichier = join(dossier, 'lot.json');
      writeFileSync(fichier, JSON.stringify(L20));
      const reglages = lireReglagesTextes({ FICHIER_TEXTES: fichier, PREMIER_JOUR: P }, { enLigne: false });
      const r = await importerAuDemarrage({
        urlBase: base.urlProprietaire, modeRoles: 'roles', reglages, enLigne: false, journal: creerJournal((t) => lignes.push(t)),
        schema: base.schema, horloge: horlogeReglable(instantParis('2026-12-31', 12, 0)),
      });
      assert.equal(r.issue, 'inchange');
      assert.deepEqual(lignes.map((l) => JSON.parse(l)), [
        { evenement: 'demarrage', detail: 'textes inchanges' }, { evenement: 'demarrage', detail: 'jours sautes', nombre: 3 },
      ]);
    } finally {
      rmSync(dossier, { recursive: true, force: true });
    }
  });
});

describe('le planificateur et le lot qui s’épuise : un soir sans texte, le message de ce qui se révèle, et rien à qui rien ne se révèle ; moins de sept jours, dit chaque jour', () => {
  let base: BaseDeTest;
  const lignes: string[] = [];
  const journal = creerJournal((t) => lignes.push(t));
  const lu = () => lignes.map((l) => JSON.parse(l) as Record<string, unknown>);
  before(async () => {
    base = await baseDeTest('roles');
    await peupler(base); // calendrier : lundi 19, mardi 20, mercredi 21 octobre 2026
  });
  after(async () => { await base?.fin(); });

  function fauxEnvoyeur() {
    const envoyes: MessageApns[] = [];
    const e: EnvoyeurApns = {
      async envoyer(_jeton, message): Promise<ResultatApns> { envoyes.push(message); return { statut: 200, raison: null, retirer: false }; },
      fermer() {},
    };
    return { e, envoyes };
  }
  const commeLeJeu = <T>(f: (c: pg.PoolClient) => Promise<T>) => enTransaction(base.module('jeu'), {}, f, { lectureSeule: true });
  // Branché comme dans principal.ts.
  // `ceQuiAttend` : absent, la forme de repli (rien ne se révèle à personne).
  const planificateur = (horloge: ReturnType<typeof horlogeReglable>, e: EnvoyeurApns, texteCeSoir?: (jour: string) => Promise<boolean>,
    ceQuiAttend?: CeQuiAttend) =>
    creerPlanificateur({
      pools: { envoi: base.module('envoi'), menage: base.module('menage') }, envoyeur: e, horloge, journal,
      ...(ceQuiAttend ? { ceQuiAttend } : {}),
      texteCeSoir: texteCeSoir ?? ((jour) => commeLeJeu((c) => texteSOuvreLe(c, jour))),
      joursAServir: (maintenant) => commeLeJeu((c) => joursAServir(c, maintenant)), seuilJours: JOURS_D_AVANCE,
    });

  test('lundi 19 à 18h, le texte du mardi s’ouvre : le message part ; mercredi 21 à 18h, aucun texte : rien ne part à qui rien ne se révèle, le message de la réponse aux autres (D-198)', async () => {
    const { e, envoyes } = fauxEnvoyeur();
    const horloge = horlogeReglable(instantParis(JOURS.lundi, 18, 0));
    const p = planificateur(horloge, e);
    await p.tic();
    assert.ok(envoyes.length > 0, `le message du mardi ${lignes.join('')}`);
    const n = envoyes.length;
    lignes.length = 0;
    horloge.regler(instantParis(JOURS.mercredi, 18, 0));
    await p.tic();
    horloge.avancer(15_000);
    await p.tic();
    assert.equal(envoyes.length, n, 'rien ne se révèle (la forme de repli) : aucun message');
    assert.deepEqual(lu().filter((l) => l.detail === 'aucun texte ce soir'), [{ evenement: 'planificateur', detail: 'aucun texte ce soir' }], 'une seule ligne');
    assert.equal((await base.admin.query("SELECT 1 FROM envoi WHERE jour = $1 AND sorte = 'soir'", [JOURS.mercredi])).rowCount, 0, 'aucun verrou');
    // Un autre serveur, à 18h01, où chacun a répondu au texte révélé : « Adopté ou rejeté ? La réponse t’attend. »
    const vote: CeQuiAttend = async () => ({ avaitDesCartes: false, avaitReponduAuTexteRevele: true, titresCeSoir: false });
    const q = planificateur(horlogeReglable(instantParis(JOURS.mercredi, 18, 1)), e, undefined, vote);
    await q.tic();
    const partis = envoyes.slice(n).map((m) => m.aps.alert.body);
    assert.ok(partis.length > 0);
    assert.ok(partis.every((t) => t === MESSAGES_18H_SANS_TEXTE[1]), partis.join(' | '));
    assert.equal((await base.admin.query("SELECT 1 FROM envoi WHERE jour = $1 AND sorte = 'soir'", [JOURS.mercredi])).rowCount, partis.length);
  });

  test('la lecture du calendrier qui échoue à 18h, sans lecture réussie plus tôt ce jour-là : rien ne part, aucun verrou, « soir inconnu » une fois (D-198 point 2)', async () => {
    const { e, envoyes } = fauxEnvoyeur();
    lignes.length = 0;
    const horloge = horlogeReglable(instantParis('2026-10-22', 18, 0));
    const p = planificateur(horloge, e, () => Promise.reject(new Error('base muette')));
    await p.tic();
    horloge.avancer(15_000);
    await p.tic();
    assert.equal(envoyes.length, 0);
    assert.deepEqual(lu().filter((l) => l.detail === 'soir inconnu'), [{ evenement: 'planificateur', detail: 'soir inconnu' }]);
    assert.equal((await base.admin.query("SELECT 1 FROM envoi WHERE jour = $1 AND sorte = 'soir'", ['2026-10-22'])).rowCount, 0);
  });

  test('chaque jour, dans le créneau du ménage : le nombre de jours encore à servir, sous sept ; une fois par jour', async () => {
    const { e } = fauxEnvoyeur();
    lignes.length = 0;
    const horloge = horlogeReglable(instantParis(JOURS.mardi, 10, 0)); // reste le texte du 21, qui s'ouvre le 20 à 18h
    const p = planificateur(horloge, e);
    await p.tic();
    horloge.avancer(3_600_000);
    await p.tic();
    horloge.regler(instantParis(JOURS.mercredi, 10, 0));
    await p.tic();
    assert.deepEqual(lu().filter((l) => l.detail === 'jours bientot epuises'), [
      { evenement: 'planificateur', detail: 'jours bientot epuises', nombre: 1 },
      { evenement: 'planificateur', detail: 'jours bientot epuises', nombre: 0 },
    ]);
  });
});

describe('les réglages de production (CONTAINER) : le porteur, le relecteur d’Apple, les voies, sans fin du test, le lot épuisé', () => {
  let base: BaseDeTest;
  let s: ServeurDeTest;
  const RESPONSABLE = 'Prénom Nom-S5';
  const PRODUCTION = {
    CONTAINER: 'web-1', FIN_DU_TEST: undefined, COMPTE_PORTEUR: undefined, VOIE_EMAIL: undefined,
    RESPONSABLE, RESPONSABLE_PRENOM: 'Prénom-S5', RESPONSABLE_CONTACT: 'contact-s5@exemple.invalid',
    GOOGLE_ID_CLIENT: 'client-s5.apps.googleusercontent.com', GOOGLE_SECRET_CLIENT: 'secret-s5',
    CLE_REPONSES: b64url(CLE_REPONSES_TEST),
  };
  // En ligne, le routeur de Scalingo dit la connexion chiffrée par X-Forwarded-Proto (serveur.ts).
  const appel = (jeton: string | null, methode: 'GET' | 'POST', chemin: string, corps?: unknown) =>
    s.demande(methode, chemin, { ...(jeton ? { jeton } : {}), ...(corps === undefined ? {} : { corps }), entetes: { 'x-forwarded-proto': 'https' } });
  const jetonDuLien = (lien: string) => lien.split('#lien=')[1] as string;
  const accepter = async (lien: string): Promise<string> => {
    const carte = (await appel(null, 'GET', '/api/accord')).json.donnees;
    const r = await appel(null, 'POST', '/api/accord', { version: carte.version, empreinte: carte.empreinte, quinzeAnsEtPlus: true, jeton: jetonDuLien(lien) });
    assert.equal(r.statut, 200, r.texte);
    return r.json.donnees.jeton as string;
  };
  const compteApple = async (jeton: string, pseudo: string, sub: string): Promise<string> => {
    assert.deepEqual((await appel(jeton, 'POST', '/api/compte/pseudo', { pseudo })).json.donnees, { accepte: true });
    const { verificateur, defi } = verificateurEtDefi();
    const d = await appel(jeton, 'POST', '/api/connexion/debut', { voie: 'apple', but: 'creation', defi });
    assert.equal(d.statut, 200, d.texte);
    const r = await appel(jeton, 'POST', '/api/connexion/apple', {
      jetonIdentite: jetonApple(CLE_APPLE, contenuJuste(s.horloge.maintenant(), d.json.donnees.nonce, sub)), verificateur,
    });
    assert.equal(r.json.donnees?.etat, 'connecte', r.texte);
    return r.json.donnees.jeton as string;
  };
  let porteur = '';

  before(async () => {
    base = await baseDeTest('roles');
    const r = await importerLot(base.module('proprietaire'), { octets: octets(L7), confirmations: new Set(), premierJour: P, maintenant: MARDI_10H, enLigne: false });
    assert.equal(r.issue, 'importe');
    await enregistrerLaCarte(base.module('proprietaire'), composerLaCarte(RESPONSABLE));
    s = await serveurDeTest(base, MARDI_10H, PRODUCTION);
  });
  after(async () => {
    await s?.fin();
    await base?.fin();
  });

  test('la configuration : en ligne, protégée, elle démarre ; Apple et Google ouverts, e-mail fermé ; aucune fin du test, aucun compte du porteur', async () => {
    assert.equal(s.config.enLigne, true);
    assert.equal(s.config.protege, true);
    assert.equal(s.config.peutDemarrer, true);
    assert.deepEqual(s.config.manquants, []);
    assert.equal(s.config.finDuTest, null);
    assert.equal(s.config.comptePorteur, null);
    assert.equal(s.config.email, null);
    const etat = (await appel(null, 'GET', '/api/etat')).json.donnees;
    assert.deepEqual(etat.voies, { apple: true, google: true, email: false });
    assert.equal(etat.finDuTest, null);
  });

  test('les pages web, sans session : `/confidentialite` (la « Support URL » de la fiche App Store), `/`, `/invitation`', async () => {
    const pages = await creerPages({ config: s.config, lienAppStore: null });
    const conf = pages.servir('GET', '/confidentialite');
    assert.equal(conf?.statut, 200);
    const texte = conf?.corps.toString('utf8') ?? '';
    assert.ok(texte.includes(RESPONSABLE) && texte.includes(PRODUCTION.RESPONSABLE_CONTACT));
    assert.equal(pages.servir('GET', '/')?.statut, 200);
    assert.equal(pages.servir('GET', '/invitation')?.statut, 200);
    // Par le serveur lui-même, sans jeton ni cookie, derrière le routeur de l'hébergeur (X-Forwarded-Proto).
    const serveur = creerServeur({
      config: s.config, pools: { comptes: base.module('comptes') }, horloge: s.horloge, vitesse: 1, journal: creerJournal(() => {}),
      table: {}, recu: async () => {}, pages,
    });
    await new Promise<void>((r) => serveur.listen(0, '127.0.0.1', r));
    try {
      const port = (serveur.address() as AddressInfo).port;
      const lire = (entetes: Record<string, string>) => new Promise<{ statut: number; type: string; texte: string }>((ok, ko) => {
        http.get({ host: '127.0.0.1', port, path: '/confidentialite', headers: entetes }, (res) => {
          const m: Buffer[] = [];
          res.on('data', (x: Buffer) => m.push(x));
          res.on('end', () => ok({ statut: res.statusCode ?? 0, type: String(res.headers['content-type']), texte: Buffer.concat(m).toString('utf8') }));
        }).on('error', ko);
      });
      const r = await lire({ 'x-forwarded-proto': 'https' });
      assert.equal(r.statut, 200);
      assert.match(r.type, /^text\/html/);
      assert.ok(r.texte.includes(PRODUCTION.RESPONSABLE_CONTACT));
      // En clair, l'hébergeur renvoie vers l'adresse chiffrée.
      assert.equal((await lire({})).statut, 308);
    } finally {
      await new Promise<void>((r) => { serveur.close(() => r()); serveur.closeAllConnections(); });
    }
  });

  test('le porteur, mardi 10h, par un lien de créateur : la carte, les trois textes d’entrée, son compte Apple, son cercle', async () => {
    const lien = await fabriquerLienDeCreateur(base.module('proprietaire'), { secret: s.config.secretSession as Buffer, adressePublique: s.config.adressePublique, maintenant: MARDI_10H });
    const provisoire = await accepter(lien);
    for (const t of ['T01', 'T02', 'T03']) {
      const r = await appel(provisoire, 'POST', '/api/entree/repondre', { texte: t, reponse: { position: 2, raison: 1 }, pari: null, jeton: null });
      assert.equal(r.statut, 200, r.texte);
    }
    porteur = await compteApple(provisoire, 'Porteur-S5', 'sub.porteur.s5.0001');
    const etat = (await appel(porteur, 'GET', '/api/etat')).json.donnees;
    assert.equal(etat.session, 'compte');
    assert.equal(etat.finDuTest, null);
    const cercle = await appel(porteur, 'POST', '/api/cercle', { nom: 'Famille-S5' });
    assert.equal(cercle.statut, 200, cercle.texte);
    // Sa session : 30 jours, sans borne de fin du test.
    const expire = (await base.admin.query<{ e: Date }>(
      "SELECT max(s.expire_le) AS e FROM session s JOIN joueur j ON j.id = s.joueur_id WHERE j.etat = 'compte' AND j.pseudo = 'Porteur-S5'")).rows[0]?.e;
    assert.ok(expire && expire.getTime() >= MARDI_10H.getTime() + 29 * 86_400_000, 'une session de compte de 30 jours');
    const reglages = (await appel(porteur, 'GET', '/api/reglages')).json.donnees;
    assert.equal(reglages.finDuTest, null);
  });

  test('le relecteur d’Apple, jeudi 24 à 11h, par le lien de relecture : le cercle de démonstration, et des cartes dès son premier jour', async () => {
    const jeudi = instantParis('2026-12-24', 11, 0);
    s.horloge.regler(jeudi);
    const lien = await fabriquerLienDeRelecture(base.module('proprietaire'), { secret: s.config.secretSession as Buffer, adressePublique: s.config.adressePublique, maintenant: jeudi });
    const provisoire = await accepter(lien);
    for (const [i, t] of ['T01', 'T02', 'T03'].entries()) {
      const r = await appel(provisoire, 'POST', '/api/entree/repondre', { texte: t, reponse: { position: 4, raison: 1 }, pari: 3, jeton: null });
      assert.equal(r.statut, 200, `${i} ${r.texte}`);
    }
    const compte = await compteApple(provisoire, 'Relecteur-S5', 'sub.relecteur.s5.0001');
    const cercles = (await base.admin.query<{ c: string }>('SELECT cercle_id AS c FROM demonstration_cercle')).rows;
    assert.equal(cercles.length, 1);
    const voir = (await appel(compte, 'POST', '/api/cercle/voir', { cercle: cercles[0]?.c })).json.donnees;
    assert.deepEqual(voir.membres.map((m: { visage: { pseudo: string } }) => m.visage.pseudo), [...PERSONNAGES.map((p) => p.pseudo), 'Relecteur-S5']);
    const ouverte = (await appel(compte, 'POST', '/api/deviner/ouvrir', { cercle: cercles[0]?.c })).json.donnees;
    assert.equal(ouverte.etape.type, 'deviner', JSON.stringify(ouverte.etape));
    assert.equal(ouverte.etape.ouverte, true);
    assert.equal(ouverte.etape.texteHier.id, 'T04', 'le texte du 23, la veille');
    assert.equal(ouverte.etape.cartes.length, 3);
  });

  test('le lot épuisé (du 30 décembre au 2 janvier) : chaque écran répond, sans erreur ; les champs du soir sans texte (D-198)', async () => {
    // Le dernier texte s'ouvre le lundi 28 à 18h. Lundi midi : l'annonce « Mardi à 18h, pas de nouveau texte. ».
    const champs = async (jour: string, h: number, mn: number) => {
      s.horloge.regler(instantParis(jour, h, mn));
      const a = (await appel(porteur, 'GET', '/api/aujourdhui')).json.donnees;
      return { annonce: a.annonceSansTexte, soir: a.repere.soirSansTexte, rien: a.repere.rienARepondre };
    };
    assert.deepEqual(await champs('2026-12-27', 12, 0), { annonce: null, soir: false, rien: false });
    assert.deepEqual(await champs('2026-12-28', 12, 0), { annonce: { date: '2026-12-29', jour: 'mardi' }, soir: false, rien: false });
    assert.deepEqual(await champs('2026-12-28', 18, 5), { annonce: null, soir: true, rien: false }, 'le jour même : « Pas de nouveau texte à 18h. »');
    assert.deepEqual(await champs('2026-12-30', 12, 0), { annonce: null, soir: true, rien: true }, 'rien à répondre');
    for (const jour of ['2026-12-29', '2026-12-30', '2026-12-31', '2027-01-02']) {
      for (const [h, mn] of [[12, 0], [18, 5]] as const) {
        s.horloge.regler(instantParis(jour, h, mn));
        for (const chemin of ['/api/etat', '/api/aujourdhui', '/api/revelation', '/api/cercles', '/api/reglages']) {
          const r = await appel(porteur, 'GET', chemin);
          // La révélation sans rien à révéler répond `rien_a_reveler` (409, une réponse du contrat que l'application
          // sait lire) ; tout le reste, 200. Jamais d'erreur du serveur.
          if (chemin === '/api/revelation' && r.statut === 409) assert.equal(r.json.erreur, 'rien_a_reveler', `${jour} ${h}h${mn}`);
          else assert.equal(r.statut, 200, `${jour} ${h}h${mn} ${chemin} : ${r.texte}`);
        }
      }
    }
    s.horloge.regler(instantParis('2026-12-31', 12, 0));
    const a = (await appel(porteur, 'GET', '/api/aujourdhui')).json.donnees;
    assert.equal(a.etape.type, 'en_attendant', JSON.stringify(a.etape));
    assert.equal(a.etape.phraseDuJour, null);
  });
});

describe('l’annonce du soir vide, posée ou jamais (D-198 points 5 et 7) : l’allongement importé avant 17h30 la veille l’efface ; après, le soir reste vide', () => {
  let tot: BaseDeTest;
  let tard: BaseDeTest;
  before(async () => { tot = await baseDeTest('roles'); tard = await baseDeTest('roles'); });
  after(async () => { await tot?.fin(); await tard?.fin(); });
  const annonce = (base: BaseDeTest, maintenant: Date) => enTransaction(base.module('jeu'), {},
    async (c) => annonceDuSoirVide(await soirsAutour(c, maintenant)), { lectureSeule: true });
  const lundiMidi = instantParis('2026-12-28', 12, 0);

  test('importé le dimanche 27 à 17h : aucune annonce, le mardi 18h a son texte', async () => {
    const { importer, calendrier } = outilsDeBase(() => tot);
    assert.equal((await importer(L7, MARDI_10H)).issue, 'importe');
    assert.deepEqual(await annonce(tot, lundiMidi), { date: '2026-12-29', jour: 'mardi' }, 'sans allongement, l’annonce');
    const r = await importer(L20, instantParis('2026-12-27', 17, 0));
    if (r.issue === 'importe') assert.equal(r.sautes, 0); else assert.fail(r.issue);
    assert.equal(await annonce(tot, instantParis('2026-12-27', 18, 5)), null, 'jamais posée');
    assert.ok((await calendrier()).some((l) => l.jour === '2026-12-30'));
  });

  test('importé le dimanche 27 à 17h45 : l’annonce tient, le texte du mardi est sauté ; le mercredi reprend', async () => {
    const { importer, calendrier } = outilsDeBase(() => tard);
    assert.equal((await importer(L7, MARDI_10H)).issue, 'importe');
    const r = await importer(L20, instantParis('2026-12-27', 17, 45));
    if (r.issue === 'importe') assert.equal(r.sautes, 1); else assert.fail(r.issue);
    assert.deepEqual(await annonce(tard, instantParis('2026-12-27', 18, 5)), { date: '2026-12-29', jour: 'mardi' });
    assert.deepEqual(await annonce(tard, lundiMidi), { date: '2026-12-29', jour: 'mardi' });
    const jours = (await calendrier()).map((l) => l.jour);
    assert.ok(!jours.includes('2026-12-30') && jours.includes('2026-12-31'));
  });
});

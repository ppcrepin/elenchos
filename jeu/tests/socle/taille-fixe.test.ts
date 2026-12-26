// La taille fixe des réponses (DECISIONS-TECHNIQUES.md, 1.18 ; src/serveur/serveur.ts, `TAILLES_FIXES` ; audit de
// Back-end du 26 décembre 2026, docs/etape-6/rapports/taille-des-reponses-audit-backend.md). La preuve : quatre cercles
// de trois proches inventés, chacun avec une Marie qui répond et devine autrement, jouent la même journée sur le même
// serveur, le mercredi 21 octobre 2026. Marie répond au texte du jour par l'API (deux positions de classes différentes,
// la raison la plus courte, la plus longue, « aucune ») ; sa réponse de la veille, révélée à 18h, change de même ; elle
// devine juste, faux, ou passe. Le soir, une personne relève son défi par un lien (ses trois réponses, ses paris, son
// bilan), et Marie devine en miroir une invitée de son cercle. Chaque route de la liste rend, à chaque fois, exactement
// le nombre d'octets de sa taille (`Content-Length` compris), refus 409 compris, sous le type `TYPE_TAILLE_FIXE`, alors
// que le JSON seul, lui, change de longueur : la phrase du jour, « Ta raison… », le verdict, la réponse de l'invitant, la
// forme des bilans. Et rien ne contourne la taille : ni HEAD, ni une demande conditionnelle (aucun ETag, aucun 304), ni un
// envoi par morceaux. Les demandes, enfin : les variantes 1 et 4 envoient leurs corps comme l'application d'aujourd'hui,
// complétés jusqu'à leur taille (public/client.js, `corpsDeLaDemande`) ; les variantes 2 et 3, nus, comme une fabrication
// d'avant. Le serveur accepte les deux.

import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { after, before, describe, test } from 'node:test';
import { enTransaction } from '../../src/base/connexion.ts';
import type { Aujourdhui, BilanEntree, EtapeDeviner, EtapeRevelation, RevelationEntree } from '../../src/contrat.ts';
import { composerLaCarte } from '../../src/serveur/accord.ts';
import { b64url, chiffrerReponse } from '../../src/serveur/crypto.ts';
import { instantParis } from '../../src/serveur/horloge.ts';
import type { Route } from '../../src/serveur/journal.ts';
import { LIMITES, TAILLES_FIXES, TYPE_TAILLE_FIXE } from '../../src/serveur/serveur.ts';
import { ouvrirSession } from '../../src/serveur/sessions.ts';
import { lotInvente } from '../../outils/lot-invente.ts';
import { baseDeTest, CLE_IDENTITES_TEST, CLE_REPONSES_TEST, contenuPublic, nouveauJoueur, type BaseDeTest } from './aides.ts';
import { serveurDeTest, type ServeurDeTest } from './aides-serveur.ts';
import { interfaceJs } from '../interface/aides.ts';

/** L'application : ses corps de taille fixe (public/client.js). */
const client = await interfaceJs<{
  TAILLES_DES_DEMANDES: Readonly<Partial<Record<Route, number>>>;
  corpsDeLaDemande(route: Route, envoi: unknown): string;
}>('client.js');
const BOURREES = new Set(['1', '4']); // les variantes dont les demandes partent complétées

type Choix = { position: 1 | 2 | 3 | 4 | 5; raison: 0 | 1 | 2 | 3 | 4 }; // 0 : « aucune »
type Devinette = 'juste' | 'faux' | 'passer';
type Trois<T> = [T, T, T];
/** `entree` : les réponses d'entrée de Marie (que devine l'entrant du défi) et de Léa (que Marie devine en miroir) ;
 *  `entrant` : celles de l'entrant ; `paris` : les paris de l'entrant sur Marie, puis de Marie sur Léa. */
type Variante = {
  nom: string; hier: Choix; aujourdhui: Choix; devine: Devinette;
  entree: Trois<Choix>; entrant: Trois<Choix>; paris: Trois<1 | 2 | 3 | 4 | 5>;
};
const RESPONSABLE = 'Prénom Testeur-T7F';
const ENTREE = ['T01', 'T02', 'T03'] as const;
const raisonEnvoyee = (c: Choix) => (c.raison === 0 ? 'aucune' : c.raison);

// Les raisons de T05 et T06 du lot inventé (aides.ts, `contenuPublic` : l'ordre d'affichage est r1 à r4), rangées de la
// plus courte à la plus longue : le rang (1 à 4) de chacune.
const LOT = lotInvente({ jours: 3, reserves: 0 });
function rangsParLongueur(id: string): [court: 1 | 2 | 3 | 4, long: 1 | 2 | 3 | 4] {
  const t = LOT.textes.find((x) => x.id === id);
  assert.ok(t);
  const rangs = t.raisons.map((r, i) => ({ rang: (i + 1) as 1 | 2 | 3 | 4, n: Buffer.byteLength(r.texte) })).sort((a, b) => a.n - b.n);
  const [court, long] = [rangs[0], rangs[rangs.length - 1]];
  assert.ok(court && long && court.n < long.n, `${id} : deux raisons de longueurs différentes`);
  return [court.rang, long.rang];
}
const [HIER_COURT, HIER_LONG] = rangsParLongueur('T05');
const [JOUR_COURT, JOUR_LONG] = rangsParLongueur('T06');
const [E1, E2, E3] = ENTREE.map(rangsParLongueur) as Trois<[1 | 2 | 3 | 4, 1 | 2 | 3 | 4]>;

// Le défi et le miroir : trois justes (« 3 sur 3 »), aucun (les surprises), deux, un ; les raisons les plus longues, les
// plus courtes, « aucune ».
const VARIANTES: Variante[] = [
  {
    nom: '1', hier: { position: 5, raison: HIER_LONG }, aujourdhui: { position: 5, raison: JOUR_LONG }, devine: 'juste',
    entree: [{ position: 5, raison: E1[1] }, { position: 5, raison: E2[1] }, { position: 5, raison: E3[1] }],
    entrant: [{ position: 5, raison: E1[1] }, { position: 5, raison: E2[1] }, { position: 5, raison: E3[1] }], paris: [5, 5, 5],
  },
  {
    nom: '2', hier: { position: 3, raison: 0 }, aujourdhui: { position: 3, raison: 0 }, devine: 'faux',
    entree: [{ position: 3, raison: 0 }, { position: 3, raison: 0 }, { position: 3, raison: 0 }],
    entrant: [{ position: 3, raison: 0 }, { position: 3, raison: 0 }, { position: 3, raison: 0 }], paris: [5, 5, 5],
  },
  {
    nom: '3', hier: { position: 1, raison: HIER_COURT }, aujourdhui: { position: 1, raison: JOUR_COURT }, devine: 'passer',
    entree: [{ position: 1, raison: E1[0] }, { position: 1, raison: E2[0] }, { position: 1, raison: E3[0] }],
    entrant: [{ position: 1, raison: E1[0] }, { position: 1, raison: E2[0] }, { position: 1, raison: E3[0] }], paris: [1, 5, 1],
  },
  {
    nom: '4', hier: { position: 2, raison: 0 }, aujourdhui: { position: 4, raison: 0 }, devine: 'faux',
    entree: [{ position: 2, raison: 0 }, { position: 4, raison: E2[0] }, { position: 1, raison: E3[1] }],
    entrant: [{ position: 2, raison: 0 }, { position: 4, raison: 0 }, { position: 1, raison: E3[1] }], paris: [5, 5, 5],
  },
];

/** Ce qu'une route a rendu : le statut, le nombre d'octets reçus, la longueur annoncée, et le JSON sans les espaces. */
type Mesure = {
  route: Route; statut: number; octets: number; longueur: string | undefined; json: string; entetes: Record<string, unknown>;
  /** Les octets du corps de la demande ; null pour un GET. */
  demande: number | null;
};

describe('la taille fixe des réponses : une route rend toujours le même nombre d’octets', () => {
  let base: BaseDeTest;
  let s: ServeurDeTest;
  const mesures = new Map<string, Mesure[]>(); // variante → mesures, dans l'ordre de la journée
  const signaux = new Map<string, number[]>(); // variante → la taille de chaque signal d'étape de la révélation
  const phrases = new Map<string, string | null>();
  const tesRaisons = new Map<string, string | null>();
  const verdicts = new Map<string, string[]>();
  const defis = new Map<string, { tesRaisons: (string | null)[]; verdicts: string[]; bilan: BilanEntree; miroir: string[]; bilanMiroir: string; annonce: string }>();
  let uneSession = '';

  before(async () => {
    base = await baseDeTest('roles');
    await contenuPublic(base);
    // La carte de la version 1 (celle des accords de `nouveauJoueur`) devient celle que sert le serveur : l'entrant du
    // défi l'accepte par l'API.
    await base.admin.query('UPDATE carte_accord SET empreinte = $1 WHERE version = 1', [composerLaCarte(RESPONSABLE).empreinte]);
    s = await serveurDeTest(base, instantParis('2026-10-21', 10, 0), {
      CLE_REPONSES: b64url(CLE_REPONSES_TEST), CLE_IDENTITES: b64url(CLE_IDENTITES_TEST), RESPONSABLE,
    });
    const cercles: { v: Variante; cercle: string; jeton: string; marie: string; membre: Record<string, string>; auteur: (carte: string) => Promise<string> }[] = [];
    for (const v of VARIANTES) {
      // Des pseudos et des noms de même longueur dans chaque variante : seules les réponses diffèrent.
      const J = {
        Marie: await nouveauJoueur(base, `Marie-${v.nom}`, 'M'), Paul: await nouveauJoueur(base, `Paul-${v.nom}`, 'P'),
        Hugo: await nouveauJoueur(base, `Hugo-${v.nom}`, 'H'),
      };
      const cercle = `00000000-0000-4000-8000-0000000017a${v.nom}`;
      await base.admin.query("INSERT INTO cercle (id, intitule, entree_1, entree_2, entree_3) VALUES ($1, $2, 'T01', 'T02', 'T03')", [cercle, `Famille-${v.nom}`]);
      const membre: Record<string, string> = {};
      for (const [i, [nom, j]] of Object.entries(J).entries()) {
        const r = await base.admin.query<{ id: string }>(`INSERT INTO membre (id, cercle_id, joueur_id, rond, createur, arrive_le)
          VALUES (gen_random_uuid(), $1, $2, $3, $4, $5) RETURNING id`, [cercle, j.id, j.rond, i === 0, new Date(Date.UTC(2026, 9, 5, 8, 0, i))]);
        membre[nom] = (r.rows[0] as { id: string }).id;
      }
      // Mardi (T05, révélé mercredi à 18h) : trois réponses différentes, chaque carte n'a qu'un auteur. Mercredi (T06) :
      // Paul et Hugo ont répondu ; Marie répondra par l'API.
      // Marie a répondu aux trois textes d'entrée, comme tout joueur.
      const reponses: [keyof typeof J, string, Choix, 'jour' | 'entree'][] = [
        ['Marie', 'T05', v.hier, 'jour'], ['Paul', 'T05', { position: 4, raison: 1 }, 'jour'], ['Hugo', 'T05', { position: 1, raison: 3 }, 'jour'],
        ['Paul', 'T06', { position: 5, raison: 1 }, 'jour'], ['Hugo', 'T06', { position: 2, raison: 3 }, 'jour'],
        ...ENTREE.map((t, i) => ['Marie', t, v.entree[i] as Choix, 'entree'] as [keyof typeof J, string, Choix, 'entree']),
      ];
      for (const [nom, texte, r, moment] of reponses) {
        await base.admin.query('INSERT INTO reponse (joueur_id, texte_id, moment, chiffre, consentement_id) VALUES ($1, $2, $3, $4, $5)',
          [J[nom].id, texte, moment, chiffrerReponse(CLE_REPONSES_TEST, J[nom].id, texte, r), J[nom].consentement]);
      }
      const jeton = await enTransaction(base.module('comptes'), {}, (c) => ouvrirSession(c, s.config.secretSession as Buffer, J.Marie.id, new Date('2027-03-01T00:00:00Z')));
      const auteur = async (carte: string) => {
        const l = await base.admin.query<{ auteur: string }>('SELECT auteur_membre_id AS auteur FROM carte WHERE id = $1', [carte]);
        return (l.rows[0] as { auteur: string }).auteur;
      };
      cercles.push({ v, cercle, jeton, marie: J.Marie.id, membre, auteur });
      uneSession = jeton;
    }

    /** Une demande dont seule la taille compte (sa réponse est hors de `TAILLES_FIXES`) : l'étape de la révélation. */
    const signaler = async (v: Variante, jeton: string, corps: { etape: string; jour: string }) => {
      const route: Route = 'POST /api/revelation/etape';
      const brut = BOURREES.has(v.nom) ? client.corpsDeLaDemande(route, corps) : JSON.stringify(corps);
      const r = await s.demande('POST', '/api/revelation/etape', { jeton, brut });
      assert.equal(r.statut, 200, `${v.nom} : ${route} ${JSON.stringify(corps)}, ${r.texte}`);
      assert.deepEqual(r.json.donnees, { note: true });
      signaux.set(v.nom, [...(signaux.get(v.nom) ?? []), Buffer.byteLength(brut)]);
    };
    const mesurer = async (v: Variante, jeton: string | null, methode: 'GET' | 'POST', chemin: string, corps?: unknown): Promise<any> => {
      const route = `${methode} ${chemin}` as Route;
      const brut = corps === undefined ? undefined : BOURREES.has(v.nom) ? client.corpsDeLaDemande(route, corps) : JSON.stringify(corps);
      const r = await s.demande(methode, chemin, { ...(jeton === null ? {} : { jeton }), ...(brut === undefined ? {} : { brut }) });
      const liste = mesures.get(v.nom) ?? [];
      liste.push({
        route, statut: r.statut, octets: Buffer.byteLength(r.texte), longueur: r.entetes['content-length'], json: r.texte.trimEnd(), entetes: r.entetes,
        demande: brut === undefined ? null : Buffer.byteLength(brut),
      });
      mesures.set(v.nom, liste);
      return r.json;
    };

    // Mercredi 10h : Marie ouvre sa manche, devine, valide, répond, regarde ; puis les refus.
    for (const { v, cercle, jeton, membre, auteur } of cercles) {
      assert.deepEqual((await mesurer(v, jeton, 'GET', '/api/etat')).donnees.annonces, [], `${v.nom} : pas encore d'annonce`);
      await mesurer(v, jeton, 'GET', '/api/aujourdhui');
      const ouverte = (await mesurer(v, jeton, 'POST', '/api/deviner/ouvrir', { cercle })).donnees as Aujourdhui;
      const e = ouverte.etape as Extract<EtapeDeviner, { ouverte: true }>;
      assert.ok(e.type === 'deviner' && e.ouverte, `${v.nom} : la manche`);
      for (const carte of e.cartes) {
        const vrai = await auteur(carte.id);
        const faux = Object.values(membre).find((m) => m !== vrai && m !== membre.Marie) as string;
        if (v.devine === 'passer') {
          await mesurer(v, jeton, 'POST', '/api/deviner/passer', { carte: carte.id });
          continue;
        }
        await mesurer(v, jeton, 'POST', '/api/deviner/poser', { carte: carte.id, visage: v.devine === 'juste' ? vrai : faux });
        if (carte.raison === 'cachee') await mesurer(v, jeton, 'POST', '/api/deviner/pourquoi', { carte: carte.id, raison: v.devine === 'juste' ? 1 : 4 });
      }
      await mesurer(v, jeton, 'POST', '/api/deviner/valider', { cercle });
      await mesurer(v, jeton, 'POST', '/api/deviner/poser', { carte: e.cartes[0]?.id, visage: null }); // 409 : déjà validée
      await mesurer(v, jeton, 'GET', '/api/aujourdhui');
      const choix = v.aujourdhui;
      const fait = await mesurer(v, jeton, 'POST', '/api/repondre', { texte: 'T06', position: choix.position, raison: choix.raison === 0 ? 'aucune' : choix.raison });
      const attente = fait.donnees.aujourdhui.etape;
      assert.equal(attente.type, 'en_attendant', `${v.nom} : En attendant`);
      phrases.set(v.nom, attente.phraseDuJour);
      await mesurer(v, jeton, 'GET', '/api/aujourdhui');
      await mesurer(v, jeton, 'POST', '/api/repondre', { texte: 'T06', position: choix.position, raison: 'aucune' }); // 409 : déjà répondu
      await mesurer(v, jeton, 'POST', '/api/fiche', { texte: 'T06' });
      await mesurer(v, jeton, 'GET', '/api/moi');
      await mesurer(v, jeton, 'GET', '/api/moi/titres');
      await mesurer(v, jeton, 'POST', '/api/cercle/voir', { cercle });
    }
    // Mercredi 19h : la révélation du texte de mardi, la fiche, Moi, Le Cercle, l'écran d'un proche.
    s.horloge.regler(instantParis('2026-10-21', 19, 0));
    for (const { v, cercle, jeton, membre } of cercles) {
      const rev = await mesurer(v, jeton, 'GET', '/api/revelation');
      const etapes = rev.donnees.etapes as EtapeRevelation[];
      tesRaisons.set(v.nom, (etapes.find((x) => x.type === 'auteurs') as Extract<EtapeRevelation, { type: 'auteurs' }>).taRaison);
      verdicts.set(v.nom, etapes.filter((x) => x.type === 'attribution').map((x) => (x as Extract<EtapeRevelation, { type: 'attribution' }>).carte.verdict));
      // « Suivant », étape par étape, puis la fin : chaque signal dit l'étape où l'on est (son identifiant en dit le type).
      // Sa réponse, « noté », est hors de la liste : seule la demande compte ici.
      for (const etape of [...etapes.map((x) => x.id), 'fin']) await signaler(v, jeton, { etape, jour: rev.donnees.jour });
      await mesurer(v, jeton, 'POST', '/api/fiche', { texte: 'T05' });
      await mesurer(v, jeton, 'GET', '/api/moi');
      await mesurer(v, jeton, 'GET', '/api/moi/titres');
      await mesurer(v, jeton, 'POST', '/api/cercle/voir', { cercle });
      await mesurer(v, jeton, 'POST', '/api/proche', { cercle, membre: membre.Paul });
      await mesurer(v, jeton, 'POST', '/api/cercle/titres', { cercle });
      // Le fichier des données : ses réponses en toutes lettres (« Très favorable », « Neutre »…), ses raisons entières.
      await mesurer(v, jeton, 'GET', '/api/reglages/donnees');
      await mesurer(v, jeton, 'POST', '/api/repondre', { texte: 'T06', position: 3, raison: 'aucune' }); // 409 : texte fermé
    }
    // Mercredi soir : une personne relève le défi de Marie par son lien (18h ne change rien au défi) ; puis Marie devine
    // en miroir Léa, entrée à 18h dans son deuxième cercle.
    for (const { v, cercle, jeton, marie, membre } of cercles) {
      const invitation = await s.demande('POST', '/api/inviter', { jeton, corps: { cercle, accordVersion: '1' } });
      assert.equal(invitation.statut, 200, JSON.stringify(invitation.json));
      const lien = (invitation.json.donnees.lien as string).split('#lien=')[1] as string;
      assert.equal((await mesurer(v, null, 'POST', '/api/lien', { jeton: lien })).donnees.etat, 'ouvert');
      const carte = (await s.demande('GET', '/api/accord')).json.donnees;
      const accord = await s.demande('POST', '/api/accord', { corps: { version: carte.version, empreinte: carte.empreinte, quinzeAnsEtPlus: true, jeton: lien } });
      assert.equal(accord.statut, 200, JSON.stringify(accord.json));
      const entrant = accord.json.donnees.jeton as string;
      assert.equal((await mesurer(v, entrant, 'GET', '/api/entree')).donnees.etat, 'texte');
      const defi = { tesRaisons: [] as (string | null)[], verdicts: [] as string[], bilan: null as unknown as BilanEntree, miroir: [] as string[], bilanMiroir: '', annonce: '' };
      for (const [i, texte] of ENTREE.entries()) {
        const c = v.entrant[i] as Choix;
        const r = await mesurer(v, entrant, 'POST', '/api/entree/repondre', {
          texte, reponse: { position: c.position, raison: raisonEnvoyee(c) }, pari: v.paris[i], jeton: null,
        });
        const rev = r.donnees as RevelationEntree;
        assert.ok(rev?.pari, `${v.nom} : ${texte}, ${JSON.stringify(r)}`);
        defi.tesRaisons.push(rev.taRaison);
        defi.verdicts.push(rev.pari.verdict);
      }
      const encore = v.entrant[2] as Choix;
      await mesurer(v, entrant, 'POST', '/api/entree/repondre', { // 409 : déjà répondu
        texte: 'T03', reponse: { position: encore.position, raison: raisonEnvoyee(encore) }, pari: 3, jeton: null,
      });
      assert.equal((await mesurer(v, entrant, 'GET', '/api/entree')).donnees.etat, 'finie');
      defi.bilan = (await mesurer(v, entrant, 'GET', '/api/entree/bilan')).donnees as BilanEntree;
      // Léa : un compte, ses réponses d'entrée, son lien lié et son défi fait (le score gardé : 3, 0, 2 ou 1 réponses de
      // Marie trouvées), sa place dans « Amis », le deuxième cercle de Marie, où elle est la deuxième ; le miroir de
      // Marie, comme le pose l'annonce d'arrivée (src/serveur/routes/cercles.ts, `arrivee.noter`). L'annonce, dans
      // `GET /api/etat`, dit ce score en toutes lettres.
      const Lea = await nouveauJoueur(base, `Lea-${v.nom}`, 'L');
      const arrivee = new Date('2026-10-21T16:00:00Z');
      const amis = `00000000-0000-4000-8000-0000000017b${v.nom}`;
      await base.admin.query("INSERT INTO cercle (id, intitule, entree_1, entree_2, entree_3) VALUES ($1, $2, 'T01', 'T02', 'T03')", [amis, `Amis-${v.nom}`]);
      const marieAmis = ((await base.admin.query<{ id: string }>(`INSERT INTO membre (id, cercle_id, joueur_id, rond, createur, arrive_le)
        VALUES (gen_random_uuid(), $1, $2, 'M', true, $3) RETURNING id`, [amis, marie, new Date('2026-10-20T08:00:00Z')])).rows[0] as { id: string }).id;
      const score = ({ 1: 3, 2: 0, 3: 2, 4: 1 } as Record<string, number>)[v.nom];
      for (const [i, texte] of ENTREE.entries()) {
        await base.admin.query("INSERT INTO reponse (joueur_id, texte_id, moment, chiffre, consentement_id) VALUES ($1, $2, 'entree', $3, $4)",
          [Lea.id, texte, chiffrerReponse(CLE_REPONSES_TEST, Lea.id, texte, v.entree[i] as Choix), Lea.consentement]);
      }
      const inv = (await base.admin.query<{ id: string }>(
        `INSERT INTO invitation (id, sorte, empreinte_jeton, cercle_id, invitant_membre_id, accord_invitant_version, accord_invitant_le,
           expire_le, invite_joueur_id, lie_le, score_entree)
         VALUES (gen_random_uuid(), 'invite', $1, $2, $3, 1, $4, $4::timestamptz + interval '7 days', $5, $4, $6) RETURNING id`,
        [randomBytes(32).toString('hex'), amis, marieAmis, arrivee, Lea.id, score])).rows[0] as { id: string };
      await base.admin.query(`INSERT INTO membre (id, cercle_id, joueur_id, rond, createur, arrive_le)
        VALUES (gen_random_uuid(), $1, $2, 'L', false, $3)`, [amis, Lea.id, arrivee]);
      await base.admin.query('INSERT INTO miroir (invitation_id, cercle_id, devineur_membre_id) VALUES ($1, $2, $3)', [inv.id, amis, marieAmis]);
      const annonces = (await mesurer(v, jeton, 'GET', '/api/etat')).donnees.annonces;
      assert.equal(annonces.length, 1, `${v.nom} : l'annonce d'arrivée de Léa`);
      defi.annonce = annonces[0].texte;
      const premier = await mesurer(v, jeton, 'GET', '/api/miroir');
      assert.deepEqual([premier.donnees?.etat, premier.donnees?.texte?.id], ['texte', 'T01'], JSON.stringify(premier));
      for (const [i, texte] of ENTREE.entries()) {
        defi.miroir.push((await mesurer(v, jeton, 'POST', '/api/miroir/parier', { cercle: amis, texte, pari: v.paris[i] })).donnees.pari.verdict);
      }
      await mesurer(v, jeton, 'POST', '/api/miroir/parier', { cercle: amis, texte: 'T03', pari: 3 }); // 409 : déjà parié
      defi.bilanMiroir = (await mesurer(v, jeton, 'GET', '/api/miroir')).donnees.forme;
      defis.set(v.nom, defi);
    }
  });
  after(async () => {
    await s?.fin();
    await base?.fin();
  });

  test('les variantes jouent bien des réponses différentes : la phrase du jour, « Ta raison… » et le verdict changent', () => {
    const longueurs = (m: Map<string, unknown>) => new Set([...m.values()].map((x) => (x === null ? -1 : Buffer.byteLength(String(x)))));
    assert.ok(longueurs(phrases).size >= 2, `la phrase du jour : ${JSON.stringify([...phrases.values()])}`);
    assert.ok(longueurs(tesRaisons).size >= 3, `« Ta raison… » : ${JSON.stringify([...tesRaisons.values()])}`);
    assert.ok([...tesRaisons.values()].includes(null), '« aucune » : pas de « Ta raison… »');
    const tous = [...verdicts.values()].flat();
    assert.ok(tous.some((x) => x.startsWith('juste')) && tous.includes('faux') && tous.includes('passe'), `les verdicts : ${tous.join(', ')}`);
    // Le défi et le miroir : « Ta raison… » de l'entrant (« aucune » comprise), ses verdicts, la forme de son bilan, les
    // verdicts de Marie.
    const d = [...defis.values()];
    assert.ok(new Set(d.flatMap((x) => x.tesRaisons).map((x) => (x === null ? -1 : Buffer.byteLength(x)))).size >= 3, 'le défi : « Ta raison… »');
    assert.ok(d.flatMap((x) => x.tesRaisons).includes(null), 'le défi : « aucune »');
    assert.deepEqual(d.map((x) => x.verdicts.filter((y) => y === 'juste').length), [3, 0, 2, 1], 'le défi : 3, 0, 2 et 1 justes');
    assert.deepEqual(d.map((x) => x.miroir.filter((y) => y === 'juste').length), [3, 0, 2, 1], 'le miroir : 3, 0, 2 et 1 justes');
    assert.deepEqual(d.map((x) => (x.bilan.mode === 'invite' ? x.bilan.forme : x.bilan.mode)), ['score', 'surprises', 'score', 'surprises'],
      'le bilan : le score, ou les surprises');
    assert.deepEqual(d.map((x) => x.bilanMiroir), ['score', 'surprises', 'score', 'surprises'], 'le bilan du miroir');
    // L'annonce d'arrivée : le score de Léa en toutes lettres (« a trouvé 3 de tes 3 », « surprendre … trois fois »…).
    assert.ok(new Set(d.map((x) => Buffer.byteLength(x.annonce))).size >= 2, `l'annonce : ${d.map((x) => x.annonce).join(' | ')}`);
  });

  test('chaque route de la liste rend sa taille, à l’octet, refus compris, quelle que soit la réponse ; le JSON seul, lui, change', () => {
    const routesVues = new Set<string>();
    /** La longueur du JSON seul, par geste : la route et son rang dans la journée de la variante. */
    const jsonParGeste = new Map<string, Set<number>>();
    for (const v of VARIANTES) {
      const rangs = new Map<string, number>();
      for (const m of mesures.get(v.nom) as Mesure[]) {
        const taille = TAILLES_FIXES[m.route];
        assert.ok(taille !== undefined, `${m.route} : dans la liste`);
        assert.equal(m.octets, taille, `${v.nom} : ${m.route} (${m.statut}) rend ${m.octets} octets`);
        assert.equal(m.longueur, String(taille), `${v.nom} : ${m.route}, Content-Length`);
        assert.equal(m.entetes['transfer-encoding'], undefined, `${v.nom} : ${m.route}, jamais par morceaux`);
        assert.equal(m.entetes['cache-control'], 'no-store, no-transform', `${v.nom} : ${m.route}, Cache-Control`);
        assert.equal(m.entetes['content-type'], TYPE_TAILLE_FIXE, `${v.nom} : ${m.route}, Content-Type`);
        assert.equal(m.entetes.etag, undefined, `${v.nom} : ${m.route}, aucun ETag`);
        assert.equal(m.entetes['content-encoding'], undefined, `${v.nom} : ${m.route}, aucune compression`);
        assert.doesNotThrow(() => JSON.parse(m.json), `${v.nom} : ${m.route}, du JSON`);
        routesVues.add(m.route);
        const rang = (rangs.get(m.route) ?? 0) + 1;
        rangs.set(m.route, rang);
        const cle = `${m.route} #${rang}`;
        jsonParGeste.set(cle, (jsonParGeste.get(cle) ?? new Set()).add(Buffer.byteLength(m.json)));
      }
    }
    assert.deepEqual([...routesVues].sort(), Object.keys(TAILLES_FIXES).sort(), 'toutes les routes de la liste sont jouées');
    // Sans la taille fixe, la longueur aurait trahi la réponse : sur ces gestes, le JSON seul change d'une variante à
    // l'autre (« En attendant » et sa phrase du jour, « Ta raison… » et les verdicts, la réponse sur la fiche ; au défi,
    // la réponse de l'invitant, « Ta raison… », le verdict, la forme du bilan ; au miroir, la réponse de l'invitée et la
    // forme du bilan).
    for (const cle of ['POST /api/repondre #1', 'GET /api/aujourdhui #3', 'GET /api/revelation #1', 'POST /api/fiche #1', 'POST /api/fiche #2',
      'POST /api/entree/repondre #1', 'POST /api/entree/repondre #3', 'GET /api/entree/bilan #1', 'POST /api/miroir/parier #1',
      'GET /api/miroir #2', 'GET /api/etat #2', 'GET /api/reglages/donnees #1']) {
      assert.ok((jsonParGeste.get(cle)?.size ?? 0) >= 2, `${cle} : le JSON seul change de longueur (${[...(jsonParGeste.get(cle) ?? [])].join(', ')})`);
    }
    const refus = [...mesures.values()].flat().filter((m) => m.statut === 409);
    assert.equal(refus.length, 5 * VARIANTES.length,
      'cinq refus 409 par variante : déjà validée, déjà répondu, texte fermé ; au défi, déjà répondu ; au miroir, déjà parié');
  });

  test('les demandes : complétées (variantes 1 et 4) ou nues (2 et 3, une fabrication d’avant), le serveur les lit pareil', () => {
    const vues = new Map<Route, { bourrees: Set<number>; nues: Set<number> }>();
    for (const v of VARIANTES) {
      for (const m of mesures.get(v.nom) as Mesure[]) {
        assert.notEqual(m.statut, 400, `${v.nom} : ${m.route}, jamais requete_invalide`);
        const taille = client.TAILLES_DES_DEMANDES[m.route];
        if (taille === undefined || m.demande === null) continue;
        const l = vues.get(m.route) ?? { bourrees: new Set(), nues: new Set() };
        (BOURREES.has(v.nom) ? l.bourrees : l.nues).add(m.demande);
        vues.set(m.route, l);
      }
    }
    for (const v of VARIANTES) {
      const l = vues.get('POST /api/revelation/etape') ?? { bourrees: new Set(), nues: new Set() };
      for (const n of signaux.get(v.nom) ?? []) (BOURREES.has(v.nom) ? l.bourrees : l.nues).add(n);
      vues.set('POST /api/revelation/etape', l);
    }
    // Chaque route de la liste a été jouée des deux façons ; complétée, sa demande a toujours sa taille.
    assert.deepEqual([...vues.keys()].sort(), Object.keys(client.TAILLES_DES_DEMANDES).sort());
    for (const [route, l] of vues) {
      assert.deepEqual([...l.bourrees], [client.TAILLES_DES_DEMANDES[route]], `${route} : complétée, toujours sa taille`);
      assert.ok(l.nues.size >= 1 && [...l.nues].every((n) => n < (client.TAILLES_DES_DEMANDES[route] as number)), `${route} : jouée nue`);
    }
    // Nues, la réponse du jour et celle du défi changent de longueur d'une variante à l'autre (« aucune » ou une raison).
    assert.ok((vues.get('POST /api/repondre')?.nues.size ?? 0) >= 2, 'Répondre, nue : la longueur change');
    assert.ok((vues.get('POST /api/entree/repondre')?.nues.size ?? 0) >= 2, 'le défi, nue : la longueur change');
    assert.ok((vues.get('POST /api/revelation/etape')?.nues.size ?? 0) >= 2, 'l’étape de la révélation, nue : la longueur change');
  });

  test('rien ne contourne la taille : HEAD n’est pas servi, une demande conditionnelle reçoit la réponse entière ; seuls les refus d’avant le limiteur et le 429 partent nus', async () => {
    const tete = await s.demande('HEAD', '/api/aujourdhui', { jeton: uneSession });
    assert.equal(tete.statut, 404, 'HEAD : une adresse inconnue');
    assert.equal(tete.texte, '');
    const conditions = { 'if-none-match': '*', 'if-modified-since': 'Wed, 21 Oct 2026 08:00:00 GMT', range: 'bytes=0-9' };
    for (const jeton of [uneSession, undefined]) {
      const cond = await s.demande('GET', '/api/aujourdhui', { entetes: conditions, ...(jeton === undefined ? {} : { jeton }) });
      assert.equal(cond.statut, jeton === undefined ? 401 : 200, 'la réponse ordinaire, jamais 304 ni 206');
      assert.equal(Buffer.byteLength(cond.texte), TAILLES_FIXES['GET /api/aujourdhui']);
      assert.equal(cond.entetes['content-type'], TYPE_TAILLE_FIXE);
      assert.equal(cond.entetes.etag, undefined);
    }
    // Les refus d'avant le limiteur partent nus, et le 429 : leur taille ne dépend d'aucune donnée de joueur
    // (serveur.ts, `api`).
    const nu = (r: { texte: string; entetes: Record<string, unknown> }, statut: number, quoi: string, statutRecu: number) => {
      assert.equal(statutRecu, statut, quoi);
      assert.equal(r.texte, r.texte.trimEnd(), `${quoi} : sans espaces`);
      assert.equal(r.entetes['content-type'], 'application/json; charset=utf-8', `${quoi} : application/json`);
      assert.equal(r.entetes['cache-control'], 'no-store', `${quoi} : no-store seul`);
    };
    const question = await s.demande('GET', '/api/revelation?x', { jeton: uneSession });
    nu(question, 400, 'rien après « ? »', question.statut);
    const ailleurs = await s.demande('GET', '/api/revelation', { jeton: uneSession, origine: 'https://ailleurs.invalid' });
    nu(ailleurs, 403, 'une autre origine', ailleurs.statut);
    const fabrication = await s.demande('GET', '/api/revelation', { jeton: uneSession, fabrication: 'x' });
    nu(fabrication, 400, 'un numéro de fabrication mal formé', fabrication.statut);
    // Hors de la liste, rien ne change : la carte d'accord garde son JSON nu, son type et son en-tête.
    const carte = await s.demande('GET', '/api/accord');
    assert.equal(carte.statut, 200);
    assert.equal(carte.texte, carte.texte.trimEnd());
    assert.equal(carte.entetes['content-type'], 'application/json; charset=utf-8');
    assert.equal(carte.entetes['cache-control'], 'no-store');
    // Le 429 part nu, lui aussi : rien ne plafonne les 429. Trente jetons inconnus d'un même client, puis le
    // trente et unième est refusé sans être cherché (LIMITES.jetonsInconnus). En dernier : ce client ne fait plus
    // chercher de session.
    let refus = await s.demande('GET', '/api/revelation', { jeton: 'A'.repeat(43) });
    // Le premier, un 401, garde la taille de sa route : le limiteur plafonne les 401.
    assert.equal(refus.statut, 401, refus.texte.trimEnd());
    assert.equal(Buffer.byteLength(refus.texte), TAILLES_FIXES['GET /api/revelation']);
    assert.equal(refus.entetes['content-type'], TYPE_TAILLE_FIXE);
    for (let i = 0; i < LIMITES.jetonsInconnus && refus.statut !== 429; i++) refus = await s.demande('GET', '/api/revelation', { jeton: 'A'.repeat(43) });
    nu(refus, 429, 'le limiteur', refus.statut);
  });
});

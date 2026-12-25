// L'invité dont le défi s'arrête (lot 7 ; lot M, docs/etape-6/rapports/lot-m-apres-revues-23-decembre.md, partie 2 ;
// Juridique, docs/etape-6/rapports/quitter-lien-cascades-juridique.md) : son invitant quitte le cercle, ou efface tout,
// pendant son défi. Le lien de l'invité part avec la place de l'invitant (`ON DELETE CASCADE`), et son défi avec lui.
// Par le vrai serveur HTTP, avec un lot inventé, dans les deux modes :
// - un joueur provisoire qui a des réponses d'entrée, et plus de défi, est `defi_arrete` (src/serveur/routes/entree.ts,
//   `parcoursProvisoire`) ; l'état est le même, que l'invitant ait quitté le cercle ou tout effacé, et rien dans
//   `GET /api/etat` ne dit pourquoi ; sans aucune réponse d'entrée, il reste `dehors`, comme avant ;
// - ses réponses d'entrée restent ; il les efface lui-même depuis cet état (`POST /api/tout-effacer`, sa session
//   provisoire) ; sinon le ménage les efface avec lui, 7 jours après son accord, et pas avant ;
// - l'état n'est servi qu'aux écrans qui le connaissent (revue de code du lot 7, second tour, constat 3) : une page de
//   la porte web de cette version (`Elenchos-Ecrans`, C3) ; une application installée, seulement à partir de la première
//   fabrication qui le connaît (`PREMIERE_FABRICATION_DEFI_ARRETE`, la 25) ; aux autres, `dehors`, comme avant
//   lui, une page Chrome restée ouverte sur une version d'avant comprise (Back-end, annonce-integration3-backend.md,
//   question 5).
// Textes, joueurs et réponses inventés (lot inventé, jamais le vrai lot).

import assert from 'node:assert/strict';
import { after, before, describe, test } from 'node:test';
import { lotInvente } from '../../outils/lot-invente.ts';
import { enTransaction } from '../../src/base/connexion.ts';
import { restesDuJoueur } from '../../src/base/effacement.ts';
import { passerLeMenage } from '../../src/base/menage.ts';
import type { ModeRoles } from '../../src/serveur/config.ts';
import { composerLaCarte, enregistrerLaCarte } from '../../src/serveur/accord.ts';
import { b64url } from '../../src/serveur/crypto.ts';
import { instantParis } from '../../src/serveur/horloge.ts';
import { ouvrirSession } from '../../src/serveur/sessions.ts';
import { importerLot } from '../../src/serveur/textes.ts';
import { connaitDefiArrete } from '../../src/serveur/routes/entree.ts';
import {
  baseDeTest, CLE_REPONSES_TEST, commeJoueur, creerCercle, entrer, inviter, nouveauJoueur, repondre,
  type BaseDeTest, type Cercle, type Joueur,
} from './aides.ts';
import { ADRESSE_PUBLIQUE, serveurDeTest, type ServeurDeTest } from './aides-serveur.ts';

const P = '2027-02-08'; // le premier jour du calendrier du lot inventé
const MERCREDI_11H = instantParis('2027-02-10', 11, 0);
const JOUR_MS = 86_400_000;
const RESPONSABLE = 'Prénom Testeur-D7A';
/** Les en-têtes qu'écrit la page du navigateur de cette version (CONTRAT.md, partie 12, C3) et le navigateur lui-même
 *  (C4). */
const ENTETES_WEB = { 'elenchos-porte': 'web', 'elenchos-ecrans': '1', 'sec-fetch-site': 'same-origin' } as const;
/** Ceux d'une page restée ouverte sur une version d'avant : sans `Elenchos-Ecrans`. */
const ENTETES_WEB_D_AVANT = { 'elenchos-porte': 'web', 'sec-fetch-site': 'same-origin' } as const;

test('`connaitDefiArrete` : une page de la porte web de cette version ; une application à partir de la première fabrication qui le connaît ; sans numéro, jamais', () => {
  assert.equal(connaitDefiArrete({ porte: 'web', ecrans: 1 }, null), true);
  assert.equal(connaitDefiArrete({ porte: 'web', ecrans: 2 }, null), true);
  assert.equal(connaitDefiArrete({ porte: 'web' }, null), false, 'une page d’avant');
  assert.equal(connaitDefiArrete({ porte: 'web', fabrication: 999_999_999 }, 42), false, 'une page d’avant, quel que soit son numéro');
  assert.equal(connaitDefiArrete({ porte: 'web', ecrans: 1 }, null, 2), false);
  assert.equal(connaitDefiArrete({ ecrans: 1 }, null), false, 'sans la porte, la génération ne compte pas');
  assert.equal(connaitDefiArrete({}, null), false);
  assert.equal(connaitDefiArrete({ fabrication: 999_999_999 }, null), false, 'aucune fabrication ne le connaît encore');
  assert.equal(connaitDefiArrete({ fabrication: 41 }, 42), false);
  assert.equal(connaitDefiArrete({ fabrication: 42 }, 42), true);
  assert.equal(connaitDefiArrete({ fabrication: 43 }, 42), true);
  assert.equal(connaitDefiArrete({}, 42), false, 'sans numéro');
});

for (const mode of ['roles', 'repli'] as ModeRoles[]) {
  describe(`L'invité dont le défi s'arrête : son invitant part pendant le défi (lot 7), mode « ${mode} »`, () => {
    let base: BaseDeTest;
    let s: ServeurDeTest;
    const J: Record<string, Joueur> = {};
    let famille: Cercle;
    let amis: Cercle;
    const jetons = new Map<string, string>();
    const sessionDe = async (j: Joueur): Promise<string> => {
      const deja = jetons.get(j.id);
      if (deja) return deja;
      const jeton = await enTransaction(base.module('comptes'), {}, (c) =>
        ouvrirSession(c, s.config.secretSession as Buffer, j.id, new Date(MERCREDI_11H.getTime() + 60 * JOUR_MS)));
      jetons.set(j.id, jeton);
      return jeton;
    };
    const lienDe = async (j: Joueur, cercle: Cercle): Promise<string> => {
      const r = await s.demande('POST', '/api/inviter', { jeton: await sessionDe(j), corps: { cercle: cercle.id, accordVersion: '1' } });
      assert.equal(r.statut, 200, JSON.stringify(r.json));
      return (r.json.donnees.lien as string).split('#lien=')[1] as string;
    };
    /** La carte d'aujourd'hui acceptée avec un lien : le jeton de session du joueur provisoire, et son numéro. */
    const accepter = async (lien: string): Promise<{ jeton: string; id: string }> => {
      const carte = (await s.demande('GET', '/api/accord')).json.donnees;
      const avant = new Set((await base.admin.query<{ id: string }>("SELECT id FROM joueur WHERE etat = 'provisoire'")).rows.map((l) => l.id));
      const r = await s.demande('POST', '/api/accord', { corps: { version: carte.version, empreinte: carte.empreinte, quinzeAnsEtPlus: true, jeton: lien } });
      assert.equal(r.statut, 200, JSON.stringify(r.json));
      const id = (await base.admin.query<{ id: string }>("SELECT id FROM joueur WHERE etat = 'provisoire'")).rows.map((l) => l.id).filter((x) => !avant.has(x));
      assert.equal(id.length, 1);
      return { jeton: r.json.donnees.jeton as string, id: id[0] as string };
    };
    const repondreA = (jeton: string, texte: string, pari: number) =>
      s.demande('POST', '/api/entree/repondre', { jeton, corps: { texte, reponse: { position: 4, raison: 2 }, pari, jeton: null } });
    /** `GET /api/etat` par la porte web, qui connaît `defi_arrete`. */
    const etat = async (jeton: string) => {
      const r = await s.demande('GET', '/api/etat', { jeton, origine: ADRESSE_PUBLIQUE, entetes: ENTETES_WEB });
      assert.equal(r.statut, 200, JSON.stringify(r.json));
      return r.json.donnees;
    };
    /** `GET /api/etat` par l'application, avec ou sans son numéro de fabrication. */
    const etatApplication = async (jeton: string, fabrication?: string) => {
      const r = await s.demande('GET', '/api/etat', { jeton, ...(fabrication === undefined ? {} : { fabrication }) });
      assert.equal(r.statut, 200, JSON.stringify(r.json));
      return r.json.donnees;
    };
    const quitter = async (j: Joueur, cercle: Cercle) =>
      (await s.demande('POST', '/api/cercle/quitter', { jeton: await sessionDe(j), corps: { cercle: cercle.id, confirmation: 'quitter' } })).json;
    const sesReponses = async (joueur: string) =>
      (await base.admin.query<{ t: string }>("SELECT texte_id AS t FROM reponse WHERE joueur_id = $1 AND moment = 'entree' ORDER BY 1", [joueur]))
        .rows.map((l) => l.t);
    const existe = async (joueur: string) => (await base.admin.query('SELECT 1 FROM joueur WHERE id = $1', [joueur])).rowCount === 1;

    let marie = { jeton: '', id: '' };
    let zoe = { jeton: '', id: '' };
    let ugo = { jeton: '', id: '' };

    before(async () => {
      base = await baseDeTest(mode);
      const lot = lotInvente({ premierJour: P });
      const r = await importerLot(base.module('proprietaire'), {
        octets: Buffer.from(JSON.stringify(lot)), confirmations: new Set(), premierJour: P, maintenant: MERCREDI_11H, enLigne: false,
      });
      assert.equal(r.issue, 'importe');
      assert.equal(await enregistrerLaCarte(base.module('proprietaire'), composerLaCarte(RESPONSABLE)), 1);
      // La porte web allumée : `defi_arrete` n'est servi aujourd'hui qu'à elle.
      s = await serveurDeTest(base, MERCREDI_11H, { CLE_REPONSES: b64url(CLE_REPONSES_TEST), RESPONSABLE, VOIE_WEB: 'oui' });
      for (const [nom, pseudo] of [['thomas', 'Thomas-D7A'], ['paul', 'Paul-D7A'], ['lea', 'Lea-D7A']] as const) {
        J[nom] = await nouveauJoueur(base, pseudo, pseudo.charAt(0));
        await commeJoueur(base, (J[nom] as Joueur).id, async (c) => {
          for (const t of ['T01', 'T02', 'T03']) await repondre(c, J[nom] as Joueur, t, { position: 2, raison: 1 }, 'entree');
        }, undefined, MERCREDI_11H);
      }
      // « Famille » : Thomas et Paul ; « Amis » : Léa seule.
      famille = await creerCercle(base, J.thomas as Joueur, 'Famille-D7A');
      await entrer(base, famille, await inviter(base, famille, J.thomas as Joueur), J.paul as Joueur);
      amis = await creerCercle(base, J.lea as Joueur, 'Amis-D7A');
    });
    after(async () => {
      await s?.fin();
      await base?.fin();
    });

    test('Marie a répondu au premier texte du défi de Thomas, Thomas quitte « Famille » : Marie est `defi_arrete`, sans rien qui dise pourquoi ; ses réponses restent ; son lien et son défi sont partis', async () => {
      marie = await accepter(await lienDe(J.thomas as Joueur, famille));
      assert.equal((await repondreA(marie.jeton, 'T01', 1)).statut, 200);
      // Ugo a accepté la carte avec un autre lien de Thomas, sans encore répondre.
      ugo = await accepter(await lienDe(J.thomas as Joueur, famille));
      assert.deepEqual((await etat(marie.jeton)).parcours, { etape: 'entree', mode: 'invite', invitant: {
        id: famille.membres.get((J.thomas as Joueur).id), pseudo: 'Thomas-D7A', rond: 'T' }, faits: 1 });
      assert.equal((await etat(ugo.jeton)).parcours.etape, 'entree');

      assert.deepEqual((await quitter(J.thomas as Joueur, famille)).donnees, { quitte: true });

      const e = await etat(marie.jeton);
      assert.equal(e.session, 'provisoire');
      assert.deepEqual(e.parcours, { etape: 'defi_arrete' });
      const tout = JSON.stringify(e);
      for (const trace of ['Thomas-D7A', famille.membres.get((J.thomas as Joueur).id) as string, famille.id, 'quitt', 'efface']) {
        assert.ok(!tout.includes(trace), `rien ne dit pourquoi : ${trace}`);
      }
      // Sans aucune réponse d'entrée, comme avant : dehors (N1).
      assert.deepEqual((await etat(ugo.jeton)).parcours, { etape: 'dehors' });
      // Ses réponses restent ; le lien lié à elle et le défi en cours d'Ugo sont partis avec la place de Thomas.
      assert.deepEqual(await sesReponses(marie.id), ['T01']);
      assert.equal((await base.admin.query('SELECT 1 FROM invitation WHERE invite_joueur_id = $1', [marie.id])).rowCount, 0);
      assert.equal((await base.admin.query('SELECT 1 FROM defi_en_cours WHERE joueur_id = ANY ($1::uuid[])', [[marie.id, ugo.id]])).rowCount, 0);
      // Le défi ne se continue plus : les mêmes refus que pour tout joueur provisoire sans défi.
      assert.equal((await s.demande('GET', '/api/entree', { jeton: marie.jeton })).json.erreur, 'etape_incorrecte');
      assert.equal((await repondreA(marie.jeton, 'T02', 1)).json.erreur, 'etape_incorrecte');
      assert.equal((await s.demande('GET', '/api/entree/bilan', { jeton: marie.jeton })).json.erreur, 'etape_incorrecte');
      assert.deepEqual(await sesReponses(marie.id), ['T01'], 'aucun refus n’a rien écrit');
    });

    test('une application d’avant la fabrication 25 ne connaît pas `defi_arrete` : Marie y reçoit `dehors`, comme avant cet état ; à partir de la 25, et dans la porte web, `defi_arrete`', async () => {
      for (const fabrication of [undefined, '1', '24']) {
        assert.deepEqual((await etatApplication(marie.jeton, fabrication)).parcours, { etape: 'dehors' }, String(fabrication));
      }
      for (const fabrication of ['25', '26']) {
        assert.deepEqual((await etatApplication(marie.jeton, fabrication)).parcours, { etape: 'defi_arrete' }, fabrication);
      }
      assert.deepEqual((await etat(marie.jeton)).parcours, { etape: 'defi_arrete' });
    });

    test('une page Chrome restée ouverte sur une version d’avant (sans `Elenchos-Ecrans`) : Marie y reçoit `dehors`, comme l’application d’avant ; mal formé, l’en-tête ne compte pas (Back-end, annonce-integration3-backend.md, question 5)', async () => {
      const parcours = async (entetes: Record<string, string>) => {
        const r = await s.demande('GET', '/api/etat', { jeton: marie.jeton, origine: ADRESSE_PUBLIQUE, entetes, fabrication: '0' });
        assert.equal(r.statut, 200, JSON.stringify(r.json));
        return r.json.donnees.parcours;
      };
      assert.deepEqual(await parcours(ENTETES_WEB_D_AVANT), { etape: 'dehors' }, 'la page d’avant');
      for (const mal of ['', 'un', '-1', '1.0', '9999999999']) {
        assert.deepEqual(await parcours({ ...ENTETES_WEB_D_AVANT, 'elenchos-ecrans': mal }), { etape: 'dehors' }, `« ${mal} »`);
      }
      assert.deepEqual(await parcours({ ...ENTETES_WEB, 'elenchos-ecrans': '0' }), { etape: 'dehors' }, 'une génération d’avant');
      assert.deepEqual(await parcours(ENTETES_WEB), { etape: 'defi_arrete' }, 'la page de cette version');
      // L'application n'est pas une page : la génération ne lui donne rien.
      const app = await s.demande('GET', '/api/etat', { jeton: marie.jeton, entetes: { 'elenchos-ecrans': '1' } });
      assert.deepEqual(app.json.donnees.parcours, { etape: 'dehors' });
    });

    test('Zoé finit les trois textes du défi de Léa, puis Léa efface tout : le même état que Marie, mot pour mot', async () => {
      zoe = await accepter(await lienDe(J.lea as Joueur, amis));
      for (const t of ['T01', 'T02', 'T03']) assert.equal((await repondreA(zoe.jeton, t, 2)).statut, 200, t);
      assert.equal((await etat(zoe.jeton)).parcours.etape, 'entree_finie');
      const r = await s.demande('POST', '/api/tout-effacer', { jeton: await sessionDe(J.lea as Joueur), corps: { confirmation: 'tout-effacer', apple: null } });
      assert.equal(r.statut, 200, JSON.stringify(r.json));
      assert.deepEqual(await etat(zoe.jeton), await etat(marie.jeton), 'quitter ou tout effacer : rien ne les distingue');
      assert.deepEqual(await sesReponses(zoe.id), ['T01', 'T02', 'T03']);
    });

    test('depuis cet état, Marie efface ses réponses (« Effacer mes réponses », sa session provisoire) : il ne reste rien d’elle', async () => {
      const r = await s.demande('POST', '/api/tout-effacer', { jeton: marie.jeton, corps: { confirmation: 'tout-effacer', apple: null } });
      assert.equal(r.statut, 200, JSON.stringify(r.json));
      assert.equal(await existe(marie.id), false);
      assert.deepEqual(await sesReponses(marie.id), []);
      assert.deepEqual(await restesDuJoueur(base.module('menage'), marie.id), []);
      assert.deepEqual((await etat(marie.jeton)).parcours, { etape: 'dehors' }, 'sa session est partie avec elle');
    });

    test('Zoé n’efface rien : ses réponses restent 6 jours après son accord, et partent avec elle au ménage du 7e jour', async () => {
      await passerLeMenage(base.module('menage'), new Date(MERCREDI_11H.getTime() + 6 * JOUR_MS));
      assert.ok(await existe(zoe.id));
      assert.deepEqual(await sesReponses(zoe.id), ['T01', 'T02', 'T03']);
      assert.deepEqual((await etat(zoe.jeton)).parcours, { etape: 'defi_arrete' });
      await passerLeMenage(base.module('menage'), new Date(MERCREDI_11H.getTime() + 7 * JOUR_MS + 3_600_000));
      assert.equal(await existe(zoe.id), false);
      assert.deepEqual(await sesReponses(zoe.id), []);
      assert.deepEqual(await restesDuJoueur(base.module('menage'), zoe.id), []);
      assert.equal(await existe(ugo.id), false, 'Ugo, sans réponse, part de même');
    });
  });
}


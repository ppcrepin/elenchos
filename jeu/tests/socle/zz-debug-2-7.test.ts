// « Les lectures ne changent rien » (CONTRAT.md, 1.5 ; étape 2, travail 2-0), sur une base d'essai peuplée :
// - chaque lecture du registre (tout GET, et les lectures par POST : src/serveur/routes/index.ts), jouée sans session,
//   avec la session d'un compte dans un cercle et celle d'un compte dans trois cercles, rejouée deux fois : la base
//   n'a pas bougé. Une route que son travail n'a pas encore construite répond `introuvable` et compte quand même :
//   le test suit le registre, il s'étend tout seul aux routes nouvelles ;
// - la base elle-même le tient : une transaction de lecture, ouverte par l'aide des transactions, refuse d'écrire ;
//   seule une lecture qui le dit (`figerUnCalcul`) le peut.

import assert from 'node:assert/strict';
import { after, before, describe, test } from 'node:test';
import { enTransaction } from '../../src/base/connexion.ts';
import { composerLaCarte, enregistrerLaCarte, responsableDeLaCarte } from '../../src/serveur/accord.ts';
import { ouvrirSession } from '../../src/serveur/sessions.ts';
import { estUneLecture, ROUTES_PAR_MODULE } from '../../src/serveur/routes/index.ts';
import type { NomRoute } from '../../src/serveur/routeur.ts';
import { aLHeure, commeLeJoueur } from '../../src/serveur/transaction.ts';
import { baseDeTest, CLE_REPONSES_TEST, peupler, type BaseDeTest, type Monde } from './aides.ts';
import { b64url } from '../../src/serveur/crypto.ts';
import { lecturesSansEffet, type Demande } from './aides-lectures.ts';
import { serveurDeTest, type ServeurDeTest } from './aides-serveur.ts';

const MARDI_15H = new Date('2026-10-20T13:00:00Z');

/** Un corps de la bonne forme pour chaque lecture par POST : sur des numéros qui n'existent pas. Un travail
 *  qui construit une de ces routes rejoue aussi ses lectures sur de vraies données, dans son propre test, avec
 *  `lecturesSansEffet` (aides-lectures.ts). */
const CORPS: Partial<Record<NomRoute, unknown>> = {
  'POST /api/lien': { jeton: 'a'.repeat(43) },
  'POST /api/cercle/voir': { cercle: 'cercle-inconnu' },
  'POST /api/cercle/titres': { cercle: 'cercle-inconnu' },
  'POST /api/proche': { cercle: 'cercle-inconnu', membre: 'membre-inconnu' },
  'POST /api/inviter/voir': { cercle: 'cercle-inconnu' },
  'POST /api/fiche': { texte: 'T04' },
};

describe('les lectures ne changent rien', () => {
  let base: BaseDeTest;
  let m: Monde;
  let s: ServeurDeTest;
  const sessionDe = (joueur: string) => enTransaction(base.module('comptes'), {}, (c) =>
    ouvrirSession(c, s.config.secretSession as Buffer, joueur, new Date(MARDI_15H.getTime() + 30 * 86_400_000)));

  before(async () => {
    base = await baseDeTest('roles');
    m = await peupler(base);
    s = await serveurDeTest(base, MARDI_15H, { CLE_REPONSES: b64url(CLE_REPONSES_TEST) });
    // La carte de consentement, rangée comme au démarrage (principal.ts ; travail 2-2) : sans elle, `GET /api/accord`
    // n'a rien à servir.
    await enregistrerLaCarte(base.module('proprietaire'), composerLaCarte(responsableDeLaCarte(s.config) as string));
  });
  after(async () => {
    await s?.fin();
    await base?.fin();
  });

  test('chaque lecture du registre, sans session et avec deux sessions, rejouée deux fois', async () => {
    const lectures = (Object.keys(ROUTES_PAR_MODULE) as NomRoute[]).filter(estUneLecture);
    assert.ok(lectures.length >= 20);
    const jetons: (string | undefined)[] = [undefined, await sessionDe(m.marie.id), await sessionDe(m.hugo.id)];
    const demandes: Demande[] = [];
    for (const r of lectures) {
      const [methode, chemin] = r.split(' ') as ['GET' | 'POST', string];
      for (const jeton of jetons) {
        demandes.push([methode, chemin, { ...(jeton ? { jeton } : {}), ...(methode === 'POST' ? { corps: CORPS[r] ?? {} } : {}) }]);
      }
    }
    for (const [mm, cc, oo] of demandes) { const x = await s.demande(mm, cc, oo); if (x.statut >= 500) console.log("ERREUR", mm, cc, JSON.stringify(oo.corps ?? null), x.texte); } console.log(s.journal.filter((l) => l.includes("erreur")).join("\n")); const statuts = await lecturesSansEffet(s, base, demandes);
    assert.ok(statuts.every((x) => x < 500), 'aucune lecture ne doit faire une erreur du serveur');
  });

  test('la base le tient : une transaction de lecture refuse d’écrire ; une lecture qui fige un calcul le peut', async () => {
    const lecture = { maintenant: MARDI_15H, session: { id: 'x', joueur: m.marie.id, etat: 'compte' as const, expireLe: MARDI_15H }, lecture: true };
    await assert.rejects(
      commeLeJoueur(base.module('jeu'), lecture, (c) => c.query('INSERT INTO message_coupe (joueur_id) VALUES ($1)', [m.marie.id])),
      (e: unknown) => (e as { code?: string }).code === '25006');
    // Lue, la même transaction passe ; écrite hors lecture, aussi.
    const n = await commeLeJoueur(base.module('jeu'), lecture, async (c) => (await c.query('SELECT 1 FROM membre WHERE joueur_id = $1', [m.marie.id])).rowCount);
    assert.equal(n, 1);
    await commeLeJoueur(base.module('jeu'), { ...lecture, lecture: false },
      (c) => c.query('INSERT INTO message_coupe (joueur_id) VALUES ($1) ON CONFLICT DO NOTHING', [m.marie.id]));
    await commeLeJoueur(base.module('jeu'), lecture,
      (c) => c.query('DELETE FROM message_coupe WHERE joueur_id = $1', [m.marie.id]), { figerUnCalcul: true });
    await assert.rejects(aLHeure(base.module('comptes'), { ...lecture, session: null },
      (c) => c.query('DELETE FROM connexion_en_cours WHERE false')), (e: unknown) => (e as { code?: string }).code === '25006');
  });

  test('l’aide déclare le joueur et l’heure de la demande à la base', async () => {
    const ctx = { maintenant: new Date('2026-10-20T15:59:59Z'), session: { id: 'x', joueur: m.paul.id, etat: 'compte' as const, expireLe: MARDI_15H },
      lecture: true };
    const r = await commeLeJoueur(base.module('jeu'), ctx, async (c) => (await c.query<{ joueur: string; instant: string }>(
      "SELECT current_setting('elenchos.joueur', true) AS joueur, instant_du_jeu()::text AS instant")).rows[0]);
    assert.equal(r?.joueur, m.paul.id);
    assert.equal(new Date(r?.instant ?? '').toISOString(), '2026-10-20T15:59:59.000Z');
  });
});

// Le score d'un défi dans « Emporter mes données », tant qu'il est en base (Juridique,
// docs/etape-6/rapports/score-defi-emporter-juridique.md, question 1 et ses trois tests ; revue de code du lot 7,
// huitième tour, constat 2). Paul, un compte, relève deux défis par deux liens, sans rejoindre aucun des deux cercles :
// ses deux scores sont en base, sans place dans un cercle. Passé les 7 jours où le lien se lit, le jeu ne les montre
// plus, mais la base les garde jusqu'au ménage : le fichier les donne, par une lecture à part, en lecture seule, qui ne
// rend que le score et l'heure de liaison. Joueurs et cercles inventés.

import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { after, before, describe, test } from 'node:test';
import { enTransaction } from '../../src/base/connexion.ts';
import { passerLeMenage } from '../../src/base/menage.ts';
import type { ModeRoles } from '../../src/serveur/config.ts';
import { b64url } from '../../src/serveur/crypto.ts';
import { ouvrirSession } from '../../src/serveur/sessions.ts';
import { baseDeTest, CLE_REPONSES_TEST, commeJoueur, contenuPublic, creerCercle, inviter, nouveauJoueur, type BaseDeTest, type Joueur } from './aides.ts';
import { serveurDeTest, type ServeurDeTest } from './aides-serveur.ts';

const LIE = new Date('2026-10-20T08:00:00Z'); // mardi 20 octobre 2026, 10h à Paris : le premier lien
const LIE_2 = new Date(LIE.getTime() + 3_600_000); // le second, une heure plus tard
const SEPT_JOURS = 7 * 86_400_000;
const RACINE = join(import.meta.dirname, '..', '..');

type Score = { trouvees: number; premiere_reponse_au_defi_le: string };

for (const mode of ['roles', 'repli'] as ModeRoles[]) {
  describe(`Le score d’un défi dans « Emporter mes données », passé les 7 jours, jusqu’au ménage (Juridique ; revue du huitième tour, constat 2), mode « ${mode} »`, () => {
    let base: BaseDeTest;
    let s: ServeurDeTest;
    let paul: Joueur;
    let noe: Joueur;
    let ada: Joueur;
    const jeton = (j: Joueur) => enTransaction(base.module('comptes'), {}, (c) =>
      ouvrirSession(c, s.config.secretSession as Buffer, j.id, new Date('2027-03-01T00:00:00Z')));
    const fichier = async (j: Joueur, instant: Date) => {
      s.horloge.regler(instant);
      const r = await s.demande('GET', '/api/reglages/donnees', { jeton: await jeton(j) });
      assert.equal(r.statut, 200, r.texte);
      return JSON.parse(r.json.donnees.contenu) as { score_de_ton_defi: Score[]; cercles: Record<string, unknown>[] };
    };
    /** Ce que la règle de lecture du lien montre à Paul, sous le module du jeu, à cet instant. */
    const ceQueLeJeuMontre = (instant: Date) => commeJoueur(base, paul.id, async (c) =>
      (await c.query('SELECT score_entree FROM invitation WHERE invite_joueur_id = $1', [paul.id])).rowCount, undefined, instant);
    /** La lecture nouvelle, comme ce joueur (ou sans joueur déclaré). */
    const lecture = async (j: Joueur | null) => enTransaction(base.module('jeu'), j === null ? {} : { joueur: j.id }, async (c) => {
      const r = await c.query('SELECT * FROM cloison_mes_scores_de_defi()');
      return { colonnes: r.fields.map((f) => f.name), lignes: r.rows as { score: number; lie_le: Date }[] };
    }, { lectureSeule: true });
    const LES_DEUX: Score[] = [
      { trouvees: 2, premiere_reponse_au_defi_le: LIE.toISOString() }, { trouvees: 1, premiere_reponse_au_defi_le: LIE_2.toISOString() },
    ];

    before(async () => {
      base = await baseDeTest(mode);
      await contenuPublic(base);
      s = await serveurDeTest(base, LIE, { CLE_REPONSES: b64url(CLE_REPONSES_TEST) });
      paul = await nouveauJoueur(base, 'Paul-SD9', 'P');
      noe = await nouveauJoueur(base, 'Noe-SD9', 'N');
      ada = await nouveauJoueur(base, 'Ada-SD9', 'A');
      // Deux liens, de deux cercles, liés à Paul, chacun avec le score de son défi ; Paul n'en rejoint aucun.
      for (const [invitant, nom, quand, score] of [[noe, 'Famille SD9', LIE, 2], [ada, 'Amis SD9', LIE_2, 1]] as const) {
        const cercle = await creerCercle(base, invitant, nom);
        const lien = await inviter(base, cercle, invitant);
        const lie = await commeJoueur(base, paul.id, (c) => c.query(
          `UPDATE invitation SET invite_joueur_id = $1, lie_le = instant_du_jeu(), score_entree = $3
            WHERE empreinte_jeton = $2 AND lie_le IS NULL`, [paul.id, lien.jeton, score]), lien.jeton, quand);
        assert.equal(lie.rowCount, 1);
      }
    });
    after(async () => {
      await s?.fin();
      await base?.fin();
    });

    test('à 7 jours et 1 ms, le jeu ne montre plus rien de ces liens, et le fichier donne encore les deux scores, chacun une fois, avec l’heure de liaison ; à 7 jours moins 1 ms, de même', async () => {
      const avant = new Date(LIE.getTime() + SEPT_JOURS - 1);
      const apres = new Date(LIE_2.getTime() + SEPT_JOURS + 1);
      assert.equal(await ceQueLeJeuMontre(avant), 2);
      assert.deepEqual((await fichier(paul, avant)).score_de_ton_defi, LES_DEUX);
      assert.equal(await ceQueLeJeuMontre(apres), 0, 'passé les 7 jours, la règle de lecture du lien ne montre plus rien');
      const f = await fichier(paul, apres);
      assert.deepEqual(f.score_de_ton_defi, LES_DEUX, 'le fichier les donne encore, une fois chacun');
      assert.deepEqual(f.cercles, [], 'Paul n’a rejoint aucun cercle');
      // Les invitants n'ont pas ces scores dans leur fichier.
      for (const j of [noe, ada]) assert.deepEqual((await fichier(j, apres)).score_de_ton_defi, []);
    });

    test('la lecture nouvelle ne rend rien d’un autre joueur, ni aucune réponse : le score et l’heure de liaison, de ses seules lignes d’invité ; aucun autre module ne la reçoit, et seul le fichier l’appelle', async () => {
      const dePaul = await lecture(paul);
      assert.deepEqual(dePaul.colonnes, ['score', 'lie_le']);
      assert.deepEqual(dePaul.lignes.map((l) => [l.score, l.lie_le.toISOString()]), [[2, LIE.toISOString()], [1, LIE_2.toISOString()]]);
      for (const j of [noe, ada, null]) assert.deepEqual((await lecture(j)).lignes, [], j?.pseudo ?? 'sans joueur déclaré');
      if (mode === 'roles') {
        for (const m of ['menage', 'comptes', 'envoi'] as const) {
          await assert.rejects(enTransaction(base.module(m), { joueur: paul.id }, (c) => c.query('SELECT * FROM cloison_mes_scores_de_defi()')),
            /permission denied/, m);
        }
      }
      // Dans le code, un seul fichier l'appelle ; roles.ts la donne au jeu, et sa migration la crée.
      const fichiers = (d: string): string[] => readdirSync(d).flatMap((n) => {
        const p = join(d, n);
        return statSync(p).isDirectory() ? fichiers(p) : [p];
      });
      const appels = [...fichiers(join(RACINE, 'src')), ...fichiers(join(RACINE, 'outils'))]
        .filter((p) => readFileSync(p, 'utf8').includes('cloison_mes_scores_de_defi')).map((p) => relative(RACINE, p)).sort();
      assert.deepEqual(appels.filter((p) => !p.startsWith('src/base/migrations/')), ['src/base/roles.ts', 'src/serveur/emporter.ts']);
    });

    test('après le ménage qui suit les 7 jours, le score n’est plus nulle part : ni en base, ni dans le fichier, ni par la lecture nouvelle', async () => {
      const apres = new Date(LIE_2.getTime() + SEPT_JOURS + 1);
      await passerLeMenage(base.module('menage'), apres);
      assert.deepEqual((await base.admin.query('SELECT 1 FROM invitation WHERE score_entree IS NOT NULL')).rowCount, 0);
      assert.deepEqual((await fichier(paul, apres)).score_de_ton_defi, []);
      assert.deepEqual((await lecture(paul)).lignes, []);
    });
  });
}

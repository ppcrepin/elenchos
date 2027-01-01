// L'import des textes et le calendrier, dans une vraie base (src/serveur/textes.ts ; jeu/textes/FORMAT.md, parties 3,
// 5 et 7 ; étape 2, travail 2-1). Joué dans les deux modes. Aucun texte d'un lot : un lot inventé
// (outils/lot-invente.ts), et l'exemple de FORMAT.md.
//
// Le premier jour P est le lundi 15 février 2027 : le texte de rang 1 (« T04 ») est celui du jour de jeu du mardi 16 ;
// il s'ouvre le lundi 15 à 18h, heure de Paris (17h UTC).

import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, describe, test } from 'node:test';
import type pg from 'pg';
import type { FichierTextes } from '../../src/contrat.ts';
import { enTransaction } from '../../src/base/connexion.ts';
import type { ModeRoles } from '../../src/serveur/config.ts';
import { texteAu } from '../../src/serveur/badges.ts';
import { empreinteDuTexte } from '../../src/serveur/controles-textes.ts';
import { horlogeReglable, instantParis } from '../../src/serveur/horloge.ts';
import { creerJournal } from '../../src/serveur/journal.ts';
import {
  importerAuDemarrage, importerLot, jourDuTexte, lireReglagesTextes, lireTexte, raisonDeRang, raisonsDansLOrdre, texteARepondre,
  texteCourt, texteDuJour, texteMoteur, texteNomme, textesDEntree, type EntreeImport, type ResultatImport,
} from '../../src/serveur/textes.ts';
import { lotInvente } from '../../outils/lot-invente.ts';
import { baseDeTest, type BaseDeTest } from './aides.ts';

const P = '2027-02-15';
const AVANT = new Date('2027-02-10T09:00:00Z'); // mercredi 10 février, 10h à Paris
const MARDI_10H = instantParis('2027-02-16', 10, 0);
const octets = (lot: FichierTextes) => Buffer.from(JSON.stringify(lot));

/** Le lot de 63 textes du jour, et le même sans ses trois derniers (pour l'allonger ensuite, C30). */
const LONG = lotInvente({ jours: 63, premierJour: P });
const COURT = muter(LONG, (l) => { l.textes = l.textes.filter((t: any) => !(t.role === 'jour' && t.rang > 60)); });

function muter(lot: FichierTextes, f: (l: any) => void): FichierTextes {
  const copie = structuredClone(lot) as any;
  f(copie);
  for (const t of copie.textes) t.empreinte = empreinteDuTexte(t);
  return copie as FichierTextes;
}
const texte = (l: any, id: string): any => l.textes.find((t: any) => t.id === id);

for (const mode of ['roles', 'repli'] as ModeRoles[]) {
  describe(`l’import des textes, mode « ${mode} »`, () => {
    let base: BaseDeTest;
    let proprietaire: pg.Pool;
    const importer = (lot: FichierTextes | Uint8Array, maintenant: Date, o: Partial<EntreeImport> = {}): Promise<ResultatImport> =>
      importerLot(proprietaire, {
        octets: lot instanceof Uint8Array ? lot : octets(lot), confirmations: new Set(), premierJour: P, maintenant, enLigne: false, ...o,
      });
    const etat = async () => JSON.stringify([
      (await base.admin.query('SELECT * FROM texte ORDER BY id')).rows,
      (await base.admin.query('SELECT jour::text, texte_id FROM calendrier ORDER BY jour')).rows,
      (await base.admin.query('SELECT texte_id, remplacee_le::text, empreinte FROM texte_version ORDER BY texte_id, remplacee_le')).rows,
    ]);
    const commeLeJeu = <T>(f: (c: pg.PoolClient) => Promise<T>) => enTransaction(base.module('jeu'), {}, f, { lectureSeule: true });
    const refuse = async (r: Promise<ResultatImport>, controle: string, motif: string) => {
      const avant = await etat();
      const x = await r;
      assert.equal(x.issue, 'refuse');
      if (x.issue === 'refuse') assert.deepEqual([x.controle, x.motif], [controle, motif]);
      assert.equal(await etat(), avant, 'un refus laisse la base telle qu’elle était');
    };

    before(async () => {
      base = await baseDeTest(mode);
      proprietaire = base.module('proprietaire');
    });
    after(async () => { await base.fin(); });

    test('le premier import : les textes, puis le calendrier P + rang ; relancé, il ne change rien', async () => {
      const r = await importer(COURT, AVANT);
      assert.equal(r.issue, 'importe');
      if (r.issue === 'importe') assert.deepEqual([r.textes, r.calendrier], [66, 60]);
      const cal = (await base.admin.query<{ jour: string; texte_id: string }>('SELECT jour::text, texte_id FROM calendrier ORDER BY jour')).rows;
      assert.equal(cal.length, 60);
      assert.deepEqual(cal[0], { jour: '2027-02-16', texte_id: 'T04' });
      assert.deepEqual(cal[59], { jour: '2027-04-16', texte_id: 'T63' });
      const avant = await etat();
      assert.equal((await importer(COURT, AVANT)).issue, 'inchange');
      assert.equal((await importer(COURT, MARDI_10H)).issue, 'inchange');
      assert.equal(await etat(), avant);
    });

    test('la base garde le texte sans ses colonnes, plus l’ordre des raisons ; aucune réponse, aucun joueur', async () => {
      const l = (await base.admin.query('SELECT * FROM texte WHERE id = $1', ['T04'])).rows[0];
      assert.deepEqual(Object.keys(l.contenu).sort(), ['auteur', 'commission', 'lienScrutin', 'lignes', 'ordreRaisons', 'raisons', 'rang', 'scrutin', 'titre', 'vote']);
      assert.equal(l.role, 'jour');
      assert.equal(l.erratum, null);
      assert.equal(l.retire_des_portraits_le, null);
      assert.equal(l.empreinte, texte(COURT, 'T04').empreinte);
    });

    test('la lecture, sous le module du jeu : un texte, le texte d’un jour, le jour d’un texte, les textes d’entrée', async () => {
      await commeLeJeu(async (c) => {
        const t = await lireTexte(c, 'T04');
        assert.ok(t);
        assert.equal(t.empreinte, empreinteDuTexte({ ...t, ordreRaisons: undefined, retireDesPortraitsLe: undefined, versions: undefined }));
        assert.equal((await texteDuJour(c, '2027-02-16'))?.id, 'T04');
        assert.equal(await texteDuJour(c, '2027-02-15'), null);
        assert.equal(await jourDuTexte(c, 'T05'), '2027-02-17');
        assert.equal(await jourDuTexte(c, 'T01'), null);
        assert.deepEqual((await textesDEntree(c)).map((x) => x.id), ['T01', 'T02', 'T03']);
        assert.equal(await lireTexte(c, 'T98'), null);
        // Ce que l'application reçoit avant 18h : ni auteur, ni vote, ni tension ; typographié.
        const a = texteARepondre(t);
        assert.deepEqual(Object.keys(a).sort(), ['id', 'lignes', 'raisons', 'titre']);
        assert.equal(a.titre, 'Robots de l’essai numéro 1');
        assert.deepEqual(a.raisons.map((r) => r.rang), [1, 2, 3, 4]);
        for (const r of a.raisons) assert.deepEqual(Object.keys(r).sort(), ['rang', 'texte']);
        assert.deepEqual(Object.keys(texteCourt(t)).sort(), ['id', 'lignes', 'titre']);
        assert.deepEqual(Object.keys(texteNomme(t)).sort(), ['id', 'titre']);
        assert.equal(raisonDeRang(t, 1).id, t.ordreRaisons[0]);
        assert.deepEqual(raisonsDansLOrdre(t).map((r) => r.id), t.ordreRaisons);
        const m = texteMoteur(t);
        assert.deepEqual(m.raisons.map((r) => r.rang), [1, 2, 3, 4]);
        assert.equal(m.retireDesPortraits, undefined);
      });
    });

    test('un texte pas encore ouvert change librement ; 17:59:59 contre 18:00:00 la veille de son jour de jeu', async () => {
      const change = muter(COURT, (l) => { texte(l, 'T04').titre = "Robots de l'essai numéro 1, corrigé"; });
      const veille = new Date(instantParis(P, 17, 59).getTime() + 59_000);
      assert.equal((await importer(change, veille)).issue, 'importe');
      // À 18:00:00, T04 est ouvert : le remettre comme avant, sans erratum, est refusé.
      await refuse(importer(COURT, instantParis(P, 18, 0)), 'C30', 'texte ouvert changé sans erratum');
      await refuse(importer(COURT, MARDI_10H), 'C30', 'texte ouvert changé sans erratum');
    });

    test('un texte ouvert : un erratum « etiquette » ne change que pôles et sens, hors de 15h–19h et jamais le dimanche', async () => {
      const base0 = await etat();
      const ligne0 = (await base.admin.query('SELECT tension, sens, contenu, empreinte, erratum FROM texte WHERE id = $1', ['T04'])).rows[0];
      const corrige = (sorte: string, f: (t: any) => void, date = '2027-02-16') => muter(COURT, (l) => {
        texte(l, 'T04').titre = "Robots de l'essai numéro 1, corrigé";
        const t = texte(l, 'T04');
        f(t);
        t.erratum = { date, sorte, texte: 'Une correction inventée.' };
      });
      const etiquette = corrige('etiquette', (t) => { t.raisons[1].pole = t.sens; t.raisons[3].pole = 1 - t.sens; });
      await refuse(importer(etiquette, instantParis(P, 18, 30)), 'C30', 'heure du retrait');
      await refuse(importer(etiquette, instantParis('2027-02-21', 10, 0)), 'C30', 'heure du retrait'); // un dimanche
      await refuse(importer(corrige('etiquette', (t) => { t.lignes[0] = 'Une ligne changée en douce.'; }), MARDI_10H), 'C30', 'champ hors de l’erratum');
      assert.equal(await etat(), base0);
      assert.equal((await importer(etiquette, MARDI_10H)).issue, 'importe');
      const e = (await base.admin.query('SELECT erratum, retire_des_portraits_le FROM texte WHERE id = $1', ['T04'])).rows[0];
      assert.deepEqual(e, { erratum: { date: '2027-02-16', sorte: 'etiquette', texte: 'Une correction inventée.' }, retire_des_portraits_le: null });
      // La version remplacée se garde, datée du jour de jeu de l'import (le mardi 16, à 10h : le mardi 16) ; un calcul
      // daté d'avant lit les pôles d'avant, un calcul daté de ce jour ou d'après, les pôles corrigés (voie (c)).
      const v = (await base.admin.query('SELECT texte_id, remplacee_le::text AS le, tension, sens, empreinte, erratum, contenu FROM texte_version')).rows;
      // La ligne de `texte` entière, telle qu'elle était.
      assert.deepEqual(v, [{ texte_id: 'T04', le: '2027-02-16', ...ligne0 }]);
      const lu = await commeLeJeu((c) => lireTexte(c, 'T04'));
      assert.deepEqual(lu!.versions.map((x) => [x.remplaceeLe, x.texte.empreinte, x.texte.ordreRaisons]),
        [['2027-02-16', ligne0.empreinte, lu!.ordreRaisons]]);
      // Le moteur reçoit les raisons dans l'ordre d'affichage.
      const poles = (au: string) => texteAu(lu!, au).raisons.map((r) => r.pole);
      const dansLOrdre = (l: FichierTextes) => lu!.ordreRaisons.map((id) => texte(l, 'T04').raisons.find((r: any) => r.id === id).pole);
      assert.deepEqual(poles('2027-02-15'), dansLOrdre(COURT));
      assert.deepEqual(poles('2027-02-16'), dansLOrdre(etiquette));
      assert.notDeepEqual(poles('2027-02-15'), poles('2027-02-16'));
      // Le même erratum, avec un autre changement : refusé (il faut un erratum nouveau).
      await refuse(importer(muter(etiquette, (l) => { texte(l, 'T04').lignes[2] = 'Une ligne changée sous le même erratum.'; }), MARDI_10H), 'C30', 'texte ouvert changé sans erratum');
    });

    test('un erratum « revele » ne change que l’auteur, le vote et les groupes ; un « repondu » sort le texte des portraits, pour toujours', async () => {
      const actuel = async () => {
        const t = await commeLeJeu((c) => lireTexte(c, 'T04'));
        const { ordreRaisons: _o, retireDesPortraitsLe: _r, versions: _v, ...reste } = t!;
        return reste;
      };
      const depart = await actuel();
      const avec = (sorte: string, date: string, f: (t: any) => void) => muter(COURT, (l) => {
        const i = l.textes.findIndex((x: any) => x.id === 'T04');
        l.textes[i] = structuredClone(depart);
        f(l.textes[i]);
        l.textes[i].erratum = { date, sorte, texte: 'Une autre correction inventée.' };
      });
      await refuse(importer(avec('revele', '2027-02-17', (t) => { t.raisons[0].texte = 'Une raison réécrite.'; }), MARDI_10H), 'C30', 'champ hors de l’erratum');
      const revele = avec('revele', '2027-02-17', (t) => { t.vote.date = lendemain(t.vote.date); });
      const r = await importer(revele, MARDI_10H);
      assert.equal(r.issue, 'importe', r.issue === 'refuse' ? `${r.controle} ${r.motif}` : '');
      // Le « repondu », à 18h30 un lundi : refusé ; le mardi à 10h : accepté, avec la date du retrait.
      const repondu = avec('repondu', '2027-02-18', (t) => { t.lignes[1] = 'Une ligne vraiment corrigée.'; });
      await refuse(importer(repondu, instantParis('2027-02-22', 18, 30)), 'C30', 'heure du retrait');
      await refuse(importer(repondu, instantParis('2027-02-21', 10, 0)), 'C30', 'heure du retrait'); // un dimanche
      // Un « repondu » garde l'étiquette du texte servi (Contenu et Back-end, 24 décembre) : le pôle d'une raison, le
      // sens, la tension. Le sens se change ici avec les côtés des raisons, pour que le texte tienne C13 : le côté d'une
      // raison n'est pas dans l'étiquette, le sens l'est.
      const mardi23 = instantParis('2027-02-23', 10, 0);
      const autrement = (f: (t: any) => void) => avec('repondu', '2027-02-18', (t) => { t.lignes[1] = 'Une ligne vraiment corrigée.'; f(t); });
      const raison = (t: any, id: string) => t.raisons.find((r: any) => r.id === id);
      await refuse(importer(autrement((t) => {
        const sansPole = raison(t, 'r2').pole === 'aucun';
        raison(t, 'r2').pole = sansPole ? t.sens : 'aucun';
        raison(t, 'r4').pole = sansPole ? 1 - t.sens : 'aucun';
      }), mardi23), 'C30', 'étiquette changée par un repondu');
      const inverser = (t: any) => {
        t.sens = 1 - t.sens;
        [raison(t, 'r1').cote, raison(t, 'r3').cote] = [raison(t, 'r3').cote, raison(t, 'r1').cote];
      };
      // T12, le texte S suivant, pas encore ouvert, s'inverse aussi : l'équilibre des sens tient (C23).
      await refuse(importer(muter(autrement(inverser), (l) => inverser(texte(l, 'T12'))), mardi23), 'C30', 'étiquette changée par un repondu');
      // La tension, sur un texte d'entrée (T01, S → T) : changée sur un texte du jour, elle romprait d'abord l'équilibre des
      // sens du lot inventé (C23), qui ne porte que sur les textes du jour.
      await refuse(importer(muter(repondu, (l) => {
        Object.assign(texte(l, 'T01'), { tension: 'T', erratum: { date: '2027-02-18', sorte: 'repondu', texte: "Une correction inventée de l'entrée." } });
      }), mardi23), 'C30', 'étiquette changée par un repondu');
      const mardi = instantParis('2027-02-23', 10, 0);
      assert.equal((await importer(repondu, mardi)).issue, 'importe');
      const l = (await base.admin.query('SELECT retire_des_portraits_le::text AS r, erratum FROM texte WHERE id = $1', ['T04'])).rows[0];
      assert.equal(l.r, '2027-02-23');
      assert.equal(l.erratum.sorte, 'repondu');
      assert.equal((await commeLeJeu((c) => lireTexte(c, 'T04')).then((t) => texteMoteur(t!))).retireDesPortraits, true);
      // Un « repondu » ne redevient jamais une autre sorte.
      const ensuite = await actuel();
      const etiquette = muter(COURT, (x) => {
        const i = x.textes.findIndex((t: any) => t.id === 'T04');
        x.textes[i] = structuredClone(ensuite);
        x.textes[i].erratum = { date: '2027-02-24', sorte: 'etiquette', texte: 'Encore une.' };
      });
      await refuse(importer(etiquette, instantParis('2027-02-24', 10, 0)), 'C30', 'erratum repondu changé de sorte');
    });

    test('les versions remplacées : une ligne par version ; deux corrections le même jour de jeu gardent la première ; un import relancé n’en ajoute pas ; le jeu les lit sans pouvoir les écrire ; le ménage ne les lit pas', async () => {
      // T04 : l'étiquette, le mardi 16 à 10h, puis l'erratum « revele », le même jour de jeu, puis le « repondu », le
      // mardi 23 à 10h (les deux tests d'avant). Le mardi 16 garde la version d'avant l'étiquette, pas celle d'entre les
      // deux ; le mardi 23, la version d'avant le « repondu », qui porte l'erratum « revele ».
      const lignes = async () => (await base.admin.query<{ texte_id: string; le: string; sorte: string | null; empreinte: string }>(
        "SELECT texte_id, remplacee_le::text AS le, erratum->>'sorte' AS sorte, empreinte FROM texte_version ORDER BY texte_id, remplacee_le")).rows;
      const avant = await lignes();
      assert.deepEqual(avant.map((x) => [x.texte_id, x.le, x.sorte]), [['T04', '2027-02-16', null], ['T04', '2027-02-23', 'revele']]);
      assert.equal(avant[0]!.empreinte, texte(muter(COURT, (l) => { texte(l, 'T04').titre = "Robots de l'essai numéro 1, corrigé"; }), 'T04').empreinte);
      const lu = await commeLeJeu((c) => lireTexte(c, 'T04'));
      assert.deepEqual(lu!.versions.map((x) => [x.remplaceeLe, x.texte.erratum?.sorte ?? null]), [['2027-02-16', null], ['2027-02-23', 'revele']]);
      assert.equal(texteAu(lu!, '2027-02-22').retireDesPortraits, undefined);
      assert.equal(texteAu(lu!, '2027-02-23').retireDesPortraits, true);
      // Relancé, l'import ne change rien, et n'ajoute aucune version.
      assert.equal((await importer(await lotDeLaBase(), instantParis('2027-02-24', 10, 0))).issue, 'inchange');
      assert.deepEqual(await lignes(), avant);
      // Le jeu lit les versions, il ne les écrit pas (seul le propriétaire, à l'import).
      const ecrire = (sql: string) => enTransaction(base.module('jeu'), {}, async (c) => (await c.query(sql)).rowCount);
      await assert.rejects(ecrire("INSERT INTO texte_version SELECT id, '2027-03-01', tension, sens, contenu, empreinte, erratum FROM texte WHERE id = 'T05'"));
      for (const sql of ["UPDATE texte_version SET sens = 1 - sens", 'DELETE FROM texte_version']) {
        const n = await ecrire(sql).catch(() => 0);
        assert.equal(n, 0, sql);
      }
      assert.deepEqual(await lignes(), avant);
      // Le ménage ne les lit pas : aucun de ses codes ne s'en sert (revue du huitième tour, remarque 1). Refusé par ses
      // droits en mode « roles », par la règle de lecture en mode « repli ». Témoin : il lit `texte`.
      const commeLeMenage = (sql: string) => enTransaction(base.module('menage'), {}, async (c) => (await c.query(sql)).rows,
        { lectureSeule: true });
      assert.ok((await commeLeMenage('SELECT id FROM texte')).length > 0);
      if (mode === 'roles') {
        await assert.rejects(commeLeMenage('SELECT * FROM texte_version'), (e: unknown) => (e as { code?: string }).code === '42501');
      } else {
        assert.deepEqual(await commeLeMenage('SELECT * FROM texte_version'), []);
      }
    });

    test('un texte ouvert ne quitte ni le lot, ni son jour ; un texte d’entrée est ouvert dès qu’il est en base', async () => {
      const lot = await lotDeLaBase();
      const jeudi = instantParis('2027-02-25', 10, 0);
      // T05 change d'identifiant (« T70 ») : pour la base, T05 quitte le lot.
      await refuse(importer(muter(lot, (l) => { texte(l, 'T05').id = 'T70'; }), jeudi), 'C30', 'texte ouvert retiré');
      await refuse(importer(lot, jeudi, { premierJour: '2027-02-14' }), 'C30', 'texte ouvert déplacé');
      await refuse(importer(lot, jeudi, { premierJour: null }), 'C30', 'premier jour absent');
      await refuse(importer(muter(lot, (l) => { texte(l, 'T01').titre = "Bancs de l'essai numéro 1, revus"; }), jeudi), 'C30', 'texte ouvert changé sans erratum');
      await refuse(importer(muter(lot, (l) => { const a = texte(l, 'T01'); const b = texte(l, 'T02'); [a.rang, b.rang] = [b.rang, a.rang]; }), jeudi), 'C30', 'texte ouvert déplacé');
    });

    test('le lot s’allonge en fin de calendrier sans toucher aux textes ouverts ; un texte à venir peut partir ou s’échanger avec la réserve', async () => {
      const lot = await lotDeLaBase();
      const jeudi = instantParis('2027-02-25', 10, 0);
      const avant = (await base.admin.query('SELECT * FROM texte WHERE id <= $1 ORDER BY id', ['T13'])).rows;
      const long = muter(LONG, (l) => { const i = l.textes.findIndex((t: any) => t.id === 'T04'); l.textes[i] = texte(lot, 'T04'); });
      const r = await importer(long, jeudi);
      assert.equal(r.issue, 'importe');
      if (r.issue === 'importe') assert.deepEqual([r.textes, r.calendrier], [3, 3]);
      assert.deepEqual((await base.admin.query('SELECT * FROM texte WHERE id <= $1 ORDER BY id', ['T13'])).rows, avant, 'les textes ouverts sont intacts');
      assert.equal((await commeLeJeu((c) => texteDuJour(c, '2027-04-19')))?.id, 'T66');
      // Le texte du rang 49 (« S », sens 0, adopté), pas encore ouvert, s'échange avec le premier texte de réserve.
      const echange = muter(long, (l) => {
        const j = l.textes.find((t: any) => t.role === 'jour' && t.rang === 49);
        const r0 = l.textes.find((t: any) => t.role === 'reserve' && t.rang === 1);
        [j.role, r0.role] = ['reserve', 'jour'];
        [j.rang, r0.rang] = [1, 49];
      });
      const e = await importer(echange, jeudi);
      assert.equal(e.issue, 'importe', e.issue === 'refuse' ? `${e.controle} ${e.motif}` : '');
      assert.equal((await commeLeJeu((c) => texteDuJour(c, jourDeRang(49))))?.id, 'T67');
      assert.equal((await commeLeJeu((c) => jourDuTexte(c, 'T52'))), null);
      // Un texte du jour à venir quitte le lot (le dernier) : accepté, il part de la base.
      const sansDernier = muter(echange, (l) => { l.textes = l.textes.filter((t: any) => !(t.role === 'jour' && t.rang === 63)); });
      assert.equal((await importer(sansDernier, jeudi)).issue, 'importe');
      assert.equal((await base.admin.query("SELECT count(*)::int AS n FROM texte WHERE id = 'T66'")).rows[0].n, 0);
      // Le calendrier ne reçoit pas de texte sur un jour déjà ouvert. Bien après la fin, rallonger ne bloque plus le jeu
      // (D-075, lot de lancement, 21 décembre 2026 ; avant : refusé, C30 « jour déjà ouvert ») : le jour déjà ouvert sans
      // texte est sauté, son texte gardé sans jour. Puis la base revient à son état d'avant (le test suivant en part).
      const tard = instantParis('2027-06-01', 10, 0);
      const t = await importer(echange, tard);
      assert.equal(t.issue, 'importe');
      if (t.issue === 'importe') assert.equal(t.sautes, 1);
      assert.equal(await commeLeJeu((c) => jourDuTexte(c, 'T66')), null);
      assert.equal((await importer(sansDernier, tard)).issue, 'importe');
      assert.equal((await base.admin.query("SELECT count(*)::int AS n FROM texte WHERE id = 'T66'")).rows[0].n, 0);
    });

    test('C32 : l’ordre des raisons gardé en base doit être celui que l’import recalcule', async () => {
      const lot = await lotDeLaBase();
      const jeudi = instantParis('2027-02-25', 10, 0);
      assert.equal((await importer(lot, jeudi)).issue, 'inchange');
      await base.admin.query(`UPDATE texte SET contenu = jsonb_set(contenu, '{ordreRaisons}', '["r1","r2","r3","r4"]'::jsonb) WHERE id = 'T40'`);
      const ordre = (await base.admin.query("SELECT contenu->'ordreRaisons' AS o FROM texte WHERE id = 'T40'")).rows[0].o;
      assert.notDeepEqual(ordre, texteOrdre(lot, 'T40'), 'l’ordre faussé diffère de l’ordre calculé');
      await refuse(importer(muter(lot, (l) => { texte(l, 'T40').titre += ' bis'; }), jeudi), 'C32', 'ordre des raisons changé');
      await refuse(importer(lot, jeudi), 'C32', 'ordre des raisons changé');
      await base.admin.query(`UPDATE texte SET contenu = jsonb_set(contenu, '{ordreRaisons}', $1::jsonb) WHERE id = 'T40'`, [JSON.stringify(texteOrdre(lot, 'T40'))]);
    });

    test('C31 : en ligne, un lot provisoire, d’exemple ou de la législature inventée est refusé ; un lot en défaut aussi, avec le numéro de son contrôle', async () => {
      const lot = await lotDeLaBase();
      const jeudi = instantParis('2027-02-25', 10, 0);
      await refuse(importer(muter(lot, (l) => { l.lot.etat = 'provisoire'; }), jeudi, { enLigne: true }), 'C31', 'lot provisoire');
      await refuse(importer(muter(lot, (l) => { l.lot.exemple = true; }), jeudi, { enLigne: true }), 'C31', 'lot d’exemple');
      await refuse(importer(muter(lot, (l) => { texte(l, 'T50').titre = 'Robots : la suite'; }), jeudi), 'C6', 'deux-points');
      await refuse(importer(lot, jeudi, { premierJour: '2026-11-01' }), 'C26', 'vote trop proche du service');
      await refuse(importer(Buffer.from('{ illisible'), jeudi), 'C1', 'fichier illisible');
      // Le lot inventé porte la législature inventée 99 : en ligne, refusé même final (C31) ; hors ligne, inchangé.
      await refuse(importer(lot, jeudi, { enLigne: true }), 'C31', 'législature inventée');
      assert.equal((await importer(lot, jeudi)).issue, 'inchange');
    });

    test('deux imports en même temps (deux conteneurs pendant une mise en ligne) : l’un importe, l’autre ne change rien', async () => {
      const lot = muter(await lotDeLaBase(), (l) => { texte(l, 'T60').titre = "Horloges de l'essai numéro 57, revues"; });
      const jeudi = instantParis('2027-02-25', 10, 0);
      const [a, b] = await Promise.all([importer(lot, jeudi), importer(lot, jeudi)]);
      assert.deepEqual([a.issue, b.issue].sort(), ['importe', 'inchange']);
    });

    test('l’import au démarrage : il lit le fichier et ses confirmations, et le journal ne dit que l’issue et le numéro du contrôle', async () => {
      const dossier = mkdtempSync(join(tmpdir(), 'backend-textes-'));
      try {
        const lignes: string[] = [];
        const journal = creerJournal((t) => lignes.push(t));
        const fichier = join(dossier, 'lot.json');
        const lot = await lotDeLaBase();
        const TRACE = 'Zorglub';
        writeFileSync(fichier, JSON.stringify(muter(lot, (l) => { texte(l, 'T50').titre = `${TRACE} : la suite`; })));
        const reglages = lireReglagesTextes({ FICHIER_TEXTES: fichier, PREMIER_JOUR: P }, { enLigne: false });
        const d = { urlBase: base.urlProprietaire, modeRoles: mode, reglages, enLigne: false, journal, schema: base.schema };
        const horloge = horlogeReglable(instantParis('2027-02-25', 10, 0));
        assert.equal((await importerAuDemarrage({ ...d, horloge })).issue, 'refuse');
        writeFileSync(fichier, JSON.stringify(lot));
        assert.equal((await importerAuDemarrage({ ...d, horloge })).issue, 'inchange');
        // Une raison à confirmer (C17), confirmée dans `confirmations.json`, à côté du lot.
        const aConfirmer = muter(lot, (l) => { texte(l, 'T50').raisons[0].texte = 'La sécurité des passants compte.'; });
        writeFileSync(fichier, JSON.stringify(aConfirmer));
        assert.equal((await importerAuDemarrage({ ...d, horloge })).issue, 'refuse');
        const cle = `C17:T50:${empreinteDuTexte(texte(aConfirmer, 'T50')).slice(0, 8)}:raisons[0].texte`;
        writeFileSync(join(dossier, 'confirmations.json'), JSON.stringify({ format: 'elenchos-confirmations/1', confirmations: [cle] }));
        assert.equal((await importerAuDemarrage({ ...d, horloge })).issue, 'importe');
        // Un fichier absent : refusé, sans rien lever.
        const absent = lireReglagesTextes({ FICHIER_TEXTES: join(dossier, 'absent.json'), PREMIER_JOUR: P }, { enLigne: false });
        assert.equal((await importerAuDemarrage({ ...d, reglages: absent, horloge })).issue, 'refuse');
        const lu = lignes.map((l) => JSON.parse(l) as Record<string, unknown>);
        assert.deepEqual(lu.map((l) => [l.evenement, l.detail, l.erreur ?? null]), [
          ['demarrage', 'textes refuses', 'C6'], ['demarrage', 'textes inchanges', null], ['demarrage', 'textes refuses', 'C17'],
          ['demarrage', 'textes importes', null], ['demarrage', 'textes refuses', 'fichier'],
        ]);
        assert.ok(!lignes.join('').includes(TRACE));
        assert.ok(!lignes.join('').includes('T50'));
        // Remis comme avant, pour les tests qui suivent.
        await importer(lot, instantParis('2027-02-25', 10, 0));
      } finally {
        rmSync(dossier, { recursive: true, force: true });
      }
    });

    test('l’exemple s’importe en local, sans calendrier faute de texte du jour à P + 1 ailleurs que le sien', async () => {
      const autre = await baseDeTest(mode);
      try {
        const r = await importerLot(autre.module('proprietaire'), {
          octets: Buffer.from(JSON.stringify(exemple())), confirmations: new Set(), premierJour: null, maintenant: AVANT, enLigne: false,
        });
        assert.equal(r.issue, 'importe');
        assert.equal((await autre.admin.query('SELECT count(*)::int AS n FROM texte')).rows[0].n, 2);
        assert.equal((await autre.admin.query('SELECT count(*)::int AS n FROM calendrier')).rows[0].n, 0);
        // Le module du jeu ne peut pas écrire les textes (seul le propriétaire le peut, migration 0002).
        await assert.rejects(enTransaction(autre.module('jeu'), {}, (c) => c.query("UPDATE texte SET sens = 1 WHERE id = 'T01'").then((x) => {
          if ((x.rowCount ?? 0) === 0) throw Object.assign(new Error('aucune ligne'), { code: 'aucune' });
        })));
      } finally {
        await autre.fin();
      }
    });

    test('une résolution sans commission s’importe, et se relit avec `commission` à null', async () => {
      const autre = await baseDeTest(mode);
      try {
        const lot = muter(LONG, (l) => { const t = texte(l, 'T08'); t.vote.objet = 'resolution'; t.vote.etape = 'aucune'; t.commission = null; });
        const r = await importerLot(autre.module('proprietaire'), {
          octets: octets(lot), confirmations: new Set(), premierJour: P, maintenant: AVANT, enLigne: false,
        });
        assert.equal(r.issue, 'importe', r.issue === 'refuse' ? `${r.controle} ${r.motif}` : '');
        const t = await enTransaction(autre.module('jeu'), {}, (c) => lireTexte(c, 'T08'), { lectureSeule: true });
        assert.equal(t?.commission, null);
        assert.equal(t?.vote.objet, 'resolution');
        assert.equal(t?.empreinte, texte(lot, 'T08').empreinte);
      } finally {
        await autre.fin();
      }
    });

    /** Le lot tel que la base le garde maintenant (pour repartir de son état). */
    async function lotDeLaBase(): Promise<FichierTextes> {
      const textes = (await base.admin.query('SELECT id FROM texte ORDER BY id')).rows.map((l: { id: string }) => l.id);
      const lus = await commeLeJeu(async (c) => Promise.all(textes.map((id) => lireTexte(c, id))));
      return {
        ...COURT,
        textes: lus.map((t) => {
          const { ordreRaisons: _o, retireDesPortraitsLe: _r, versions: _v, ...reste } = t!;
          return reste;
        }),
      };
    }
  });
}

function lendemain(d: string): string {
  const x = new Date(d + 'T12:00:00Z');
  x.setUTCDate(x.getUTCDate() + 1);
  return x.toISOString().slice(0, 10);
}

function jourDeRang(rang: number): string {
  const d = new Date(P + 'T12:00:00Z');
  d.setUTCDate(d.getUTCDate() + rang);
  return d.toISOString().slice(0, 10);
}

function texteOrdre(lot: FichierTextes, id: string): string[] {
  const t = lot.textes.find((x) => x.id === id)!;
  // Le même calcul que l'import (controles-textes.ts, ordreDesRaisons) : on le refait ici à la main.
  return [...t.raisons.map((r) => r.id)].sort((a, b) => {
    const h = (x: string) => createHashHex(`elenchos|ordre-raisons|${id}|${x}`);
    return h(a) < h(b) ? -1 : 1;
  });
}

function createHashHex(s: string): string {
  return createHash('sha256').update(s, 'utf8').digest('hex');
}
function exemple(): FichierTextes {
  return JSON.parse(readFileSync(join(import.meta.dirname, '..', '..', 'textes', 'exemple.json'), 'utf8')) as FichierTextes;
}

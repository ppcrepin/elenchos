// C21 avec le registre des entrées, dans une vraie base (src/serveur/textes.ts, `importerLot`, `importerAuDemarrage` ;
// D-162, D-164 point 1, D-166 point 3 ; revue de code du jugement des formes à l'entrée, I1, I2, I4, I5). Joué dans les
// deux modes. Aucun texte d'un lot : le lot inventé (outils/lot-invente.ts).
//
// Le premier jour P est le lundi 15 février 2027. Le lot court a 60 textes du jour ; le long, 63. Le texte du rang 61
// (« T64 ») est celui du jour de jeu du samedi 17 avril, qui s'ouvre le vendredi 16 avril à 18h, heure de Paris.

import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, describe, test } from 'node:test';
import type pg from 'pg';
import type { FichierTextes } from '../../src/contrat.ts';
import type { ModeRoles } from '../../src/serveur/config.ts';
import { cleDeFormes, ecrireEntrees, empreinteDuTexte, type RegistreDesEntrees } from '../../src/serveur/controles-textes.ts';
import { horlogeReglable, instantParis } from '../../src/serveur/horloge.ts';
import { creerJournal } from '../../src/serveur/journal.ts';
import { importerAuDemarrage, importerLot, lireReglagesTextes, type EntreeImport, type ResultatImport } from '../../src/serveur/textes.ts';
import { lotInvente } from '../../outils/lot-invente.ts';
import { baseDeTest, type BaseDeTest } from './aides.ts';

const P = '2027-02-15';
const AVANT = new Date('2027-02-10T09:00:00Z');
const AVANT_18H = instantParis('2027-04-16', 17, 0);
const APRES_18H = instantParis('2027-04-16', 18, 5);
const JOUR_61 = '2027-04-17';
const octets = (lot: FichierTextes) => Buffer.from(JSON.stringify(lot));
const LONG = lotInvente({ jours: 63, premierJour: P });
const COURT = (() => {
  const l = structuredClone(LONG) as any;
  l.textes = l.textes.filter((t: any) => !(t.role === 'jour' && t.rang > 60));
  for (const t of l.textes) t.empreinte = empreinteDuTexte(t);
  return l as FichierTextes;
})();

/** Le registre d'un lot : une ligne par texte du jour, à son rang ; `sautes` marqués sautés. La phrase n'est pas comptée. */
function registre(lot: FichierTextes, sautes: readonly string[] = []): RegistreDesEntrees {
  return {
    phraseFixe: null,
    premierJour: P,
    entrees: new Map(lot.textes.filter((t) => t.role === 'jour').map((t) => [t.id, {
      id: t.id, rang: t.rang, rangEntree: t.rang, cle: cleDeFormes(t, null), saute: sautes.includes(t.id),
    }])),
  };
}

for (const mode of ['roles', 'repli'] as ModeRoles[]) {
  describe(`le registre des entrées à l’import, mode « ${mode} »`, () => {
    let base: BaseDeTest;
    let proprietaire: pg.Pool;
    const importer = (lot: FichierTextes, maintenant: Date, o: Partial<EntreeImport> = {}): Promise<ResultatImport> =>
      importerLot(proprietaire, { octets: octets(lot), confirmations: new Set(), premierJour: P, maintenant, enLigne: false, ...o });
    const etat = async () => JSON.stringify([
      (await base.admin.query('SELECT id, empreinte FROM texte ORDER BY id')).rows,
      (await base.admin.query('SELECT jour::text, texte_id FROM calendrier ORDER BY jour')).rows,
    ]);
    const jours = async () => (await base.admin.query<{ jour: string }>('SELECT jour::text AS jour FROM calendrier ORDER BY jour')).rows.map((l) => l.jour);
    const refuse = async (r: Promise<ResultatImport>, motif: string) => {
      const avant = await etat();
      const x = await r;
      assert.equal(x.issue, 'refuse');
      if (x.issue === 'refuse') assert.deepEqual([x.controle, x.motif], ['C21', motif]);
      assert.equal(await etat(), avant, 'un refus laisse la base telle qu’elle était');
    };
    const viderLaBase = async () => {
      await base.admin.query('DELETE FROM calendrier');
      await base.admin.query('DELETE FROM texte_version');
      await base.admin.query('DELETE FROM texte');
    };

    before(async () => {
      base = await baseDeTest(mode);
      proprietaire = base.module('proprietaire');
    });
    after(async () => { await base.fin(); });

    test('un jour ouvert resté vide : déclaré sauté, l’import passe et le jour reste vide ; non déclaré, refusé ; un texte servi déclaré sauté, refusé', async () => {
      await viderLaBase();
      assert.equal((await importer(COURT, AVANT, { entrees: registre(COURT) })).issue, 'importe');
      // Le lot allongé arrive après l'ouverture du jour 61, qui s'est ouvert vide.
      await refuse(importer(LONG, APRES_18H, { entrees: registre(LONG) }), 'texte sauté non déclaré');
      await refuse(importer(LONG, APRES_18H, { entrees: registre(LONG, ['T64', 'T63']) }), 'texte servi déclaré sauté');
      const r = await importer(LONG, APRES_18H, { entrees: registre(LONG, ['T64']) });
      assert.equal(r.issue, 'importe');
      if (r.issue === 'importe') assert.equal(r.sautes, 1);
      const cal = await jours();
      assert.ok(!cal.includes(JOUR_61));
      assert.ok(cal.includes('2027-04-18') && cal.includes('2027-04-19'));
      // Un redémarrage plus tard ne change rien : le jour sauté est retrouvé sauté.
      const r2 = await importer(LONG, instantParis('2027-04-17', 9, 0), { entrees: registre(LONG, ['T64']) });
      assert.equal(r2.issue, 'inchange');
      if (r2.issue === 'inchange') assert.equal(r2.sautes, 1);
    });

    test('la règle d’exploitation : importé avant 18h, le texte du soir même entre au calendrier, et le redémarrage d’après 18h ne change rien', async () => {
      await viderLaBase();
      assert.equal((await importer(COURT, AVANT, { entrees: registre(COURT) })).issue, 'importe');
      assert.equal((await importer(LONG, AVANT_18H, { entrees: registre(LONG) })).issue, 'importe');
      assert.ok((await jours()).includes(JOUR_61));
      const r = await importer(LONG, APRES_18H, { entrees: registre(LONG) });
      assert.equal(r.issue, 'inchange');
      // Le même texte déclaré sauté après coup est refusé : il a été servi.
      await refuse(importer(LONG, APRES_18H, { entrees: registre(LONG, ['T64']) }), 'texte servi déclaré sauté');
    });

    test('un registre en retard sur le lot (une ligne manque, un autre rang, une autre clé) : l’import refuse, le jeu garde le lot précédent (seconde revue, D7)', async () => {
      await viderLaBase();
      assert.equal((await importer(COURT, AVANT, { entrees: registre(COURT) })).issue, 'importe');
      // Les trois textes du lot long qui n'ont pas de ligne.
      await refuse(importer(LONG, AVANT, { entrees: registre(COURT) }), 'registre des entrées en retard');
      // Deux lignes échangées (un autre rang), puis une autre clé de formes.
      const r = registre(LONG);
      const echangees = new Map([...r.entrees].map(([id, x]) => [id, id === 'T10' ? { ...x, rang: 8 } : id === 'T11' ? { ...x, rang: 7 } : x]));
      await refuse(importer(LONG, AVANT, { entrees: { ...r, entrees: echangees } }), 'registre des entrées en retard');
      const autreCle = new Map([...r.entrees].map(([id, x]) => [id, id === 'T50' ? { ...x, cle: '0123abcd' } : x]));
      await refuse(importer(LONG, AVANT, { entrees: { ...r, entrees: autreCle } }), 'registre des entrées en retard');
      // À jour, il passe ; un autre premier jour au registre est refusé (seconde revue, D6).
      const lePremier = await importer(LONG, AVANT, { entrees: { ...r, premierJour: '2027-02-14' } });
      assert.deepEqual(lePremier.issue === 'refuse' ? [lePremier.controle, lePremier.motif] : null, ['C21', 'premier jour différent du registre']);
      assert.equal((await importer(LONG, AVANT, { entrees: r })).issue, 'importe');
    });

    test('une base neuve reproduit la production : les jours que le registre dit sautés restent vides (revue, I2)', async () => {
      await viderLaBase();
      // Un texte déclaré sauté dont le jour n'est pas ouvert : refusé, sans rien écrire.
      await refuse(importer(LONG, AVANT, { entrees: registre(LONG, ['T64']) }), 'sauté avant son jour');
      assert.deepEqual(await jours(), []);
      const r = await importer(LONG, APRES_18H, { entrees: registre(LONG, ['T64']) });
      assert.equal(r.issue, 'importe');
      if (r.issue === 'importe') assert.deepEqual([r.calendrier, r.sautes], [62, 1]);
      assert.ok(!(await jours()).includes(JOUR_61));
      assert.equal((await importer(LONG, APRES_18H, { entrees: registre(LONG, ['T64']) })).issue, 'inchange');
      // Sans registre, la base neuve met un texte à chaque jour, même ouvert (le tout premier import, comme avant).
      await viderLaBase();
      assert.equal((await importer(LONG, APRES_18H)).issue, 'importe');
      assert.ok((await jours()).includes(JOUR_61));
    });

    test('l’import au démarrage : le motif d’un refus au journal ; un registre que le système ne lit pas vaut illisible', async () => {
      await viderLaBase();
      assert.equal((await importer(COURT, AVANT)).issue, 'importe');
      const dossier = mkdtempSync(join(tmpdir(), 'backend-entrees-'));
      try {
        const lignes: string[] = [];
        const journal = creerJournal((t) => lignes.push(t));
        const fichier = join(dossier, 'lot.json');
        writeFileSync(fichier, JSON.stringify(LONG));
        const reglages = lireReglagesTextes({ FICHIER_TEXTES: fichier, PREMIER_JOUR: P }, { enLigne: false });
        assert.equal(reglages.entrees, join(dossier, 'entrees.json'));
        const d = { urlBase: base.urlProprietaire, modeRoles: mode, reglages, enLigne: false, journal, schema: base.schema, horloge: horlogeReglable(APRES_18H) };
        writeFileSync(reglages.entrees, ecrireEntrees(registre(LONG)));
        const r = await importerAuDemarrage(d);
        assert.equal(r.issue, 'refuse');
        // À la place du registre, un dossier : illisible pour le système. Le serveur ne s'arrête pas ; la règle d'avant.
        rmSync(reglages.entrees);
        mkdirSync(reglages.entrees);
        const r2 = await importerAuDemarrage(d);
        assert.equal(r2.issue, 'importe');
        if (r2.issue === 'importe') assert.ok(r2.verdict.constats.some((x) => x.motif === 'registre des entrées illisible'));
        const lu = lignes.map((l) => JSON.parse(l) as Record<string, unknown>);
        assert.deepEqual(lu.map((l) => [l.detail, l.erreur ?? null, l.motif ?? null]), [
          ['textes refuses', 'C21', 'texte sauté non déclaré'], ['textes importes', null, null], ['jours sautes', null, null],
        ]);
      } finally {
        rmSync(dossier, { recursive: true, force: true });
      }
    });
  });
}

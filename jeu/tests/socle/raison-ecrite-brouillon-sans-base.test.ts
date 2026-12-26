// La raison écrite, lot 3 : ce que le brouillon de la base garantit sans base (D-153 point 1 ; D-158 ; D-161).
// - le lanceur ne lit jamais le brouillon : il reste hors du dossier des migrations ;
// - le mot « brouillon » ne figure que dans le bloc de tête, qui part à la fusion : le reste est la forme finale ;
// - les réglages des retraits se lisent, bornés ; les droits du brouillon s'ajoutent sans rien écraser ;
// - un journal des retraits, ou une liste des choix de blocage, retouché, coupé ou mal formé est refusé avant tout rejeu.

import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { describe, test } from 'node:test';
import {
  avecLaRaisonEcrite, CARTE_DE_LA_RAISON_ECRITE, droitsDeLaRaisonEcrite, lireLesReglagesDesRetraits, NOMS_DES_REGLAGES, RETRAITS_PAR_DEFAUT,
  verifierLeJournalDesRetraits, verifierLesChoixEcrits,
} from '../../src/base/brouillons/raison-ecrite.ts';
import { CARTE } from '../../src/base/carte.ts';
import { lireMigrations } from '../../src/base/migrations.ts';
import { DROITS } from '../../src/base/roles.ts';
import { FICHIER_DU_BROUILLON } from './aides-raison-ecrite.ts';

describe('La raison écrite, le brouillon de la base, sans base', () => {
  test('le lanceur ne lit pas le brouillon : 22 migrations, aucune de la raison écrite', () => {
    assert.ok(existsSync(FICHIER_DU_BROUILLON));
    const m = lireMigrations();
    assert.equal(m.length, 22);
    assert.equal(m.at(-1)?.numero, 22);
    for (const x of m) assert.ok(!/raison_ecrite|raison-ecrite/.test(x.nom + x.sql), x.nom);
    for (const t of Object.keys(CARTE_DE_LA_RAISON_ECRITE)) assert.ok(!(t in CARTE), `${t} est déjà dans la carte en service`);
  });

  test('le brouillon est sous sa forme finale : « brouillon » ne figure que dans le bloc de tête, sans échafaudage', () => {
    const sql = readFileSync(FICHIER_DU_BROUILLON, 'utf8');
    const lignes = sql.split('\n');
    const fin = lignes.findIndex((l) => /^-- =+$/.test(l));
    assert.ok(lignes[0]?.startsWith('-- [BROUILLON]') && fin > 0 && fin < 10);
    for (const l of lignes.slice(fin + 1)) assert.ok(!/brouillon|\[TRACE\]/i.test(l), l);
    assert.ok(!/p_borne|v_demonstration|cloison_tracer_la_phrase/.test(sql));
    // La trace est dans la carte, et seul le ménage a un droit qui la nomme : la purge.
    assert.equal(CARTE_DE_LA_RAISON_ECRITE.trace_ecrite?.usage, 4);
    const droits = JSON.stringify(droitsDeLaRaisonEcrite());
    assert.deepEqual(droits.match(/trace[a-z_]*/g), ['traces']);
  });

  test('les réglages des retraits : absents, la valeur par défaut ; illisibles ou hors bornes, la valeur par défaut et le nom signalé', () => {
    assert.deepEqual(lireLesReglagesDesRetraits({}), { reglages: RETRAITS_PAR_DEFAUT, signales: [] });
    assert.deepEqual(lireLesReglagesDesRetraits({ [NOMS_DES_REGLAGES.seuil]: '5', [NOMS_DES_REGLAGES.fenetreJours]: ' 60 ',
      [NOMS_DES_REGLAGES.suspensionJours]: '7' }), { reglages: { seuil: 5, fenetreJours: 60, suspensionJours: 7 }, signales: [] });
    const r = lireLesReglagesDesRetraits({ [NOMS_DES_REGLAGES.seuil]: '0', [NOMS_DES_REGLAGES.fenetreJours]: '9x',
      [NOMS_DES_REGLAGES.suspensionJours]: '366' });
    assert.deepEqual(r.reglages, RETRAITS_PAR_DEFAUT);
    assert.deepEqual(r.signales.sort(), Object.values(NOMS_DES_REGLAGES).sort());
  });

  test('les droits du brouillon s’ajoutent à ceux en service, sans en écraser ni les changer', () => {
    const avant = JSON.stringify(DROITS);
    const tout = avecLaRaisonEcrite(DROITS);
    assert.equal(JSON.stringify(DROITS), avant);
    assert.deepEqual(tout.jeu.tables.raison_ecrite_texte, ['SELECT']);
    assert.deepEqual(tout.jeu.tables.raison_ecrite, ['SELECT'], 'aucun module du jeu ne change la marque');
    assert.deepEqual(tout.jeu.tables.raison_ecrite_retiree, ['SELECT', 'UPDATE(retrait_vu)']);
    assert.deepEqual(tout.menage.tables.raison_ecrite_texte, ['SELECT(joueur_id, texte_id)'], 'le ménage ne lit jamais le chiffré');
    assert.deepEqual(avecLaRaisonEcrite(DROITS, 'fenetre').menage.tables.raison_ecrite_texte, ['SELECT(joueur_id, texte_id)', 'DELETE']);
    for (const m of ['comptes', 'envoi', 'mesures'] as const) assert.deepEqual(tout[m], DROITS[m]);
    assert.throws(() => avecLaRaisonEcrite(tout), /déjà dans les droits/);
  });

  test('un journal des retraits mal formé est refusé, avec une raison, avant tout rejeu', () => {
    const ligne = { joueur: '00000000-0000-4000-8000-000000000001', texte: 'T04', le: '2026-10-20', suspension: null, par: 'lecteur' };
    const refus = (j: unknown, raison: RegExp) => assert.throws(() => verifierLeJournalDesRetraits(j), raison);
    refus(null, /n’est pas un journal étiqueté/);
    refus({ sorte: 'retraits' }, /n’a pas la forme/);
    const base = { sorte: 'retraits', lecture: '2026-10-21T08:00:00.000Z', nombre: 1, empreinte: '0'.repeat(64) };
    refus({ ...base, lignes: [{ ...ligne, par: 'auteur' }] }, /une ligne qui n’a pas la forme/);
    refus({ ...base, lignes: [{ ...ligne, par: 'auteur_avant_revelation', suspension: '2026-10-22' }] }, /une ligne qui n’a pas la forme/);
    refus({ ...base, nombre: 2, lignes: [ligne, ligne] }, /deux fois la même ligne/);
    refus({ ...base, nombre: 2, lignes: [ligne] }, /coupé/);
    refus({ ...base, lignes: [ligne] }, /empreinte/);
  });

  test('une liste des choix de blocage mal formée est refusée, avec une raison, avant tout rejeu', () => {
    const j1 = '00000000-0000-4000-8000-000000000001'; const j2 = '00000000-0000-4000-8000-000000000002';
    const refus = (l: unknown, raison: RegExp) => assert.throws(() => verifierLesChoixEcrits(l), raison);
    refus([], /n’est pas une liste étiquetée/);
    refus({ sorte: 'choix_ecrits' }, /n’a pas la forme/);
    const base = { sorte: 'choix_ecrits', lecture: '2026-10-21T08:00:00.000Z', nombre: 1, empreinte: '0'.repeat(64), caches: [] };
    refus({ ...base, sorte: 'choix', masques: [] }, /échangées/);
    refus({ ...base, masques: [{ joueur: j1, auteur: j1 }] }, /un masque qui n’a pas la forme/);
    refus({ ...base, masques: [{ joueur: j1, auteur: 'Marie' }] }, /un masque qui n’a pas la forme/);
    refus({ ...base, masques: [], caches: ['x'] }, /identifiant/);
    refus({ ...base, nombre: 2, masques: [], caches: [j1, j1] }, /deux fois le même choix/);
    refus({ ...base, nombre: 2, masques: [{ joueur: j1, auteur: j2 }] }, /coupée/);
    refus({ ...base, masques: [{ joueur: j1, auteur: j2 }] }, /empreinte/);
  });
});

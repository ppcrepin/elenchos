// La raison écrite, lot 3 : ce que le brouillon de la base garantit sans base (D-153 point 1 ; D-158 points 2 et 8).
// - le lanceur ne lit jamais le brouillon : il reste hors du dossier des migrations ;
// - la trace d'un an part d'un geste si le porteur dit non : hors de sa partie, seules les lignes marquées la nomment ;
// - les réglages des retraits se lisent, bornés ; les droits du brouillon s'ajoutent sans rien écraser ;
// - un journal des retraits retouché, coupé ou mal formé est refusé avant tout rejeu.

import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { describe, test } from 'node:test';
import {
  avecLaRaisonEcrite, CARTE_DE_LA_RAISON_ECRITE, droitsDeLaRaisonEcrite, lireLesReglagesDesRetraits, NOMS_DES_REGLAGES, RETRAITS_PAR_DEFAUT,
  verifierLeJournalDesRetraits,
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

  test('la trace d’un an tient dans sa partie : hors d’elle, seules les lignes marquées « [TRACE] » la nomment', () => {
    const sql = readFileSync(FICHIER_DU_BROUILLON, 'utf8');
    const debut = sql.indexOf('-- [TRACE] LA PARTIE DE LA TRACE');
    assert.ok(debut > 0);
    const avant = sql.slice(0, debut).split('\n');
    const i = avant.findIndex((l) => l.includes('-- [TRACE] début'));
    const j = avant.findIndex((l) => l.includes('-- [TRACE] fin'));
    assert.ok(i > 0 && j > i);
    const code = [...avant.slice(0, i), ...avant.slice(j + 1)].filter((l) => !l.trimStart().startsWith('--'));
    for (const l of code) assert.ok(!/trace_ecrite|cloison_tracer_la_phrase|cloison_purger_les_traces/.test(l), l);
    // Sans elle, aucune table de la carte ne la porte, et aucun droit ne la nomme, sauf la purge du ménage.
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
});

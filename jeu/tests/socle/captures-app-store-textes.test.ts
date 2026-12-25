// La place des vrais textes dans les captures de l'App Store (outils/captures-app-store-textes.ts) : un fichier donné
// par --textes est vérifié avant toute capture, et jamais lu sous jeu/textes/, le lot du jeu (D-070, point 2). Sans
// navigateur ni base. Le refus du lot se fait sur le chemin, avant toute lecture : ce test ne lit rien sous jeu/textes/.

import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { defautsDesTextes, lireLesTextes, TEXTES_INVENTES } from '../../outils/captures-app-store-textes.ts';

const { inventes: _inventes, ...FICHIER_INVENTE } = TEXTES_INVENTES;
const fichier = (o: Record<string, unknown> = {}) => ({ ...structuredClone(FICHIER_INVENTE), ...o });

test('sans fichier, les textes inventés, marqués comme tels', () => {
  assert.equal(lireLesTextes(undefined), TEXTES_INVENTES);
  assert.equal(TEXTES_INVENTES.inventes, true);
  assert.deepEqual(defautsDesTextes(FICHIER_INVENTE), []);
});

test('un fichier qui convient est pris, et ses textes ne sont pas marqués inventés', () => {
  const dossier = mkdtempSync(join(tmpdir(), 'captures-textes-'));
  try {
    const f = join(dossier, 'textes.json');
    writeFileSync(f, JSON.stringify(fichier({ origine: 'Contenu, vus par Juridique' })));
    const t = lireLesTextes(f);
    assert.equal(t.inventes, false);
    assert.equal(t.origine, 'Contenu, vus par Juridique');
    assert.deepEqual(t.hier, FICHIER_INVENTE.hier);
  } finally {
    rmSync(dossier, { recursive: true, force: true });
  }
});

test('un fichier incomplet ou incohérent est refusé, avec la raison', () => {
  assert.match(defautsDesTextes(fichier({ origine: '' })).join(), /origine/);
  assert.match(defautsDesTextes(fichier({ inventes: false })).join(), /inventes/);
  assert.match(defautsDesTextes(fichier({ duJour: { ...FICHIER_INVENTE.duJour, lignes: ['a', 'b'] } })).join(), /trois lignes/);
  assert.match(defautsDesTextes(fichier({ hier: { ...FICHIER_INVENTE.hier, raisons: ['a', 'a', 'b', 'c'] } })).join(), /identiques/);
  assert.match(defautsDesTextes(fichier({ reponseDuJour: { position: 6, raison: 1 } })).join(), /reponseDuJour/);
  assert.match(defautsDesTextes(fichier({ reponsesHier: [{ position: 4, raison: 1 }, { position: 2, raison: 1 }, { position: 3 }] })).join(), /même raison/);
  assert.match(defautsDesTextes(fichier({ reponsesHier: [{ position: 4, raison: 1 }, { position: 2, raison: 2 }, { position: 3, raison: 3 }] })).join(), /qui et pourquoi/);
  assert.match(defautsDesTextes(fichier({ surpriseDeLaSemaine: undefined })).join(), /surpriseDeLaSemaine/);
  assert.deepEqual(defautsDesTextes(null), ['le fichier n’est pas un objet JSON']);
});

test('un fichier rangé sous jeu/textes/ est refusé sans être lu', () => {
  const lot = join(import.meta.dirname, '..', '..', 'textes');
  for (const f of [join(lot, 'inexistant.json'), join(lot, 'a', 'b.json'), lot]) {
    assert.throws(() => lireLesTextes(f), /le lot du jeu/);
  }
  // Un nom voisin n'est pas le lot.
  assert.throws(() => lireLesTextes(join(lot, '..', 'textes-voisin-inexistant.json')), /illisible/);
});

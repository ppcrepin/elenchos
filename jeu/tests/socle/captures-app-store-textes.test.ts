// La place des vrais textes dans les captures de l'App Store (outils/captures-app-store-textes.ts) et les gardes de
// chemin de l'outil (outils/captures-app-store-chemins.ts) : un fichier donné par --textes est vérifié avant toute
// capture, et jamais lu si son chemin réel passe par un lot du jeu (jeu/textes/, D-070, point 2) ; le dossier des
// options ne touche ni celui des captures ni celui du dépôt. Sans navigateur ni base. Le refus du lot se fait sur le
// chemin, avant toute lecture, et la résolution s'arrête au dossier du lot : ce test ne lit ni ne regarde rien sous le
// jeu/textes/ de cet arbre. Les faux lots sont des dossiers temporaires, faits ici.

import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import {
  cheminReel, DOSSIER_DU_DEPOT, estDansUnLot, estLeDossierDuDepot, LOT, verifierLaSortie, verifierLeDossierDesOptions,
} from '../../outils/captures-app-store-chemins.ts';
import { defautsDesTextes, ditInventes, lireLesTextes, TEXTES_INVENTES, texteDOrigine } from '../../outils/captures-app-store-textes.ts';

const { inventes: _inventes, ...FICHIER_INVENTE } = TEXTES_INVENTES;
/** Un fichier d'essai qui convient : les textes inventés, sous d'autres titres, avec une origine. */
const FICHIER_D_ESSAI = {
  ...structuredClone(FICHIER_INVENTE),
  origine: 'Contenu, vus par Juridique',
  duJour: { ...FICHIER_INVENTE.duJour, titre: 'Titre d’essai du jour' },
  hier: { ...FICHIER_INVENTE.hier, titre: 'Titre d’essai d’hier' },
  surpriseDeLaSemaine: 'Surprise d’essai',
};
const fichier = (o: Record<string, unknown> = {}) => ({ ...structuredClone(FICHIER_D_ESSAI), ...o });
const JSON_VALIDE = JSON.stringify(fichier());

/** Un dossier temporaire, effacé après `f`. */
function dansUnDossier(f: (d: string) => void) {
  const d = realpathSync(mkdtempSync(join(tmpdir(), 'captures-chemins-')));
  try {
    f(d);
  } finally {
    rmSync(d, { recursive: true, force: true });
  }
}

test('sans fichier, les textes inventés, marqués comme tels', () => {
  assert.equal(lireLesTextes(undefined), TEXTES_INVENTES);
  assert.equal(TEXTES_INVENTES.inventes, true);
  assert.deepEqual(defautsDesTextes(FICHIER_D_ESSAI), []);
  assert.equal(ditInventes(texteDOrigine(TEXTES_INVENTES)), true);
  assert.equal(ditInventes(texteDOrigine({ ...TEXTES_INVENTES, inventes: false, origine: 'Contenu' })), false);
});

test('un fichier qui convient est pris, et ses textes ne sont pas marqués inventés', () => {
  dansUnDossier((d) => {
    const f = join(d, 'textes.json');
    writeFileSync(f, JSON_VALIDE);
    const t = lireLesTextes(f);
    assert.equal(t.inventes, false);
    assert.equal(t.origine, 'Contenu, vus par Juridique');
    assert.deepEqual(t.hier, FICHIER_D_ESSAI.hier);
  });
});

test('un fichier incomplet ou incohérent est refusé, avec la raison', () => {
  assert.match(defautsDesTextes(fichier({ origine: '' })).join(), /origine/);
  assert.match(defautsDesTextes(fichier({ inventes: false })).join(), /inventes/);
  assert.match(defautsDesTextes(fichier({ duJour: { ...FICHIER_D_ESSAI.duJour, lignes: ['a', 'b'] } })).join(), /trois lignes/);
  assert.match(defautsDesTextes(fichier({ hier: { ...FICHIER_D_ESSAI.hier, raisons: ['a', 'a', 'b', 'c'] } })).join(), /identiques/);
  assert.match(defautsDesTextes(fichier({ reponseDuJour: { position: 6, raison: 1 } })).join(), /reponseDuJour/);
  assert.match(defautsDesTextes(fichier({ reponsesHier: [{ position: 4, raison: 1 }, { position: 2, raison: 1 }, { position: 3 }] })).join(), /même raison/);
  assert.match(defautsDesTextes(fichier({ reponsesHier: [{ position: 4, raison: 1 }, { position: 2, raison: 2 }, { position: 3, raison: 3 }] })).join(), /qui et pourquoi/);
  assert.match(defautsDesTextes(fichier({ surpriseDeLaSemaine: undefined })).join(), /surpriseDeLaSemaine/);
  assert.deepEqual(defautsDesTextes(null), ['le fichier n’est pas un objet JSON']);
  assert.deepEqual(defautsDesTextes([]), ['le fichier n’est pas un objet JSON']);
  // Un seul texte aux trois places : écrit deux fois à l'identique, il est pris ; un même titre sur deux textes, non.
  assert.deepEqual(defautsDesTextes(fichier({ hier: structuredClone(FICHIER_D_ESSAI.duJour) })), []);
  assert.match(defautsDesTextes(fichier({ hier: { ...FICHIER_D_ESSAI.hier, titre: FICHIER_D_ESSAI.duJour.titre } })).join(), /pas le même texte/);
});

test('« Inventés : non » veut dire de vrais textes : ni une origine en attente, ni un titre inventé', () => {
  for (const origine of ['EN ATTENTE de Contenu', 'Contenu, le 26 décembre : en attente de Juridique']) {
    assert.match(defautsDesTextes(fichier({ origine })).join(), /EN ATTENTE/, origine);
  }
  // Les textes inventés recopiés tels quels, l'exemple de l'en-tête : refusés, titre par titre.
  const d = defautsDesTextes({ ...structuredClone(FICHIER_INVENTE), origine: 'Contenu, vus par Juridique' });
  assert.equal(d.filter((x) => /titre d’un texte inventé/.test(x)).length, 3, d.join(' ; '));
  // Un seul titre inventé suffit, même avec une autre casse, d'autres espaces ou une apostrophe droite.
  assert.match(defautsDesTextes(fichier({ duJour: { ...FICHIER_D_ESSAI.duJour, titre: ` ${FICHIER_INVENTE.duJour.titre.toUpperCase()} ` } })).join(), /texte inventé/);
  assert.match(defautsDesTextes(fichier({ surpriseDeLaSemaine: FICHIER_INVENTE.surpriseDeLaSemaine.replace(/’/g, "'") })).join(), /texte inventé/);
  // Un fichier lu le refuse aussi.
  dansUnDossier((dossier) => {
    const f = join(dossier, 'attente.json');
    writeFileSync(f, JSON.stringify(fichier({ origine: 'EN ATTENTE' })));
    assert.throws(() => lireLesTextes(f), /EN ATTENTE/);
  });
});

test('une réponse qui n’est pas un objet est refusée avec la raison, sans planter', () => {
  for (const x of [null, 3, 'Favorable', [4, 1]]) {
    assert.match(defautsDesTextes(fichier({ reponsesHier: [{ position: 4, raison: 1 }, { position: 2, raison: 2 }, x] })).join(), /reponsesHier\[2\] n’est pas un objet/);
    assert.match(defautsDesTextes(fichier({ reponsesHier: [x, { position: 2, raison: 2 }, { position: 3 }] })).join(), /reponsesHier\[0\] n’est pas un objet/);
    assert.match(defautsDesTextes(fichier({ reponseDuJour: x })).join(), /reponseDuJour/);
    assert.match(defautsDesTextes(fichier({ duJour: x })).join(), /duJour/);
  }
});

test('un fichier rangé sous le jeu/textes/ de cet arbre est refusé sans être lu, « .. » compris', () => {
  for (const f of [join(LOT, 'inexistant.json'), join(LOT, 'a', 'b.json'), LOT, join(LOT, 'a', '..', 'b.json'), join(LOT, '..', 'textes', 'b.json')]) {
    assert.throws(() => lireLesTextes(f), /le lot du jeu/, f);
  }
  // Un nom voisin n'est pas le lot : il est cherché, et n'existe pas.
  assert.throws(() => lireLesTextes(join(LOT, '..', 'textes-voisin-inexistant.json')), /illisible/);
  // « .. » qui sort du lot en sort.
  assert.equal(estDansUnLot(join(LOT, '..', 'outils', 'x.json')), false);
});

test('un lot d’un autre arbre, quelle que soit la casse, et les liens symboliques vers un lot sont refusés sans être lus', () => {
  dansUnDossier((d) => {
    // Un faux lot, dans un autre arbre, avec un fichier valide : s'il était lu, il serait accepté.
    const autre = join(d, 'autre-arbre', 'jeu', 'textes');
    mkdirSync(autre, { recursive: true });
    writeFileSync(join(autre, 't.json'), JSON_VALIDE);
    assert.throws(() => lireLesTextes(join(autre, 't.json')), /le lot du jeu/);
    // La casse.
    const casse = join(d, 'casse', 'JEU', 'Textes');
    mkdirSync(casse, { recursive: true });
    writeFileSync(join(casse, 't.json'), JSON_VALIDE);
    assert.throws(() => lireLesTextes(join(casse, 't.json')), /le lot du jeu/);
    // Un lien vers le fichier, et un lien vers le dossier.
    symlinkSync(join(autre, 't.json'), join(d, 'lien.json'));
    assert.throws(() => lireLesTextes(join(d, 'lien.json')), /le lot du jeu/);
    symlinkSync(autre, join(d, 'lien-dossier'));
    assert.throws(() => lireLesTextes(join(d, 'lien-dossier', 't.json')), /le lot du jeu/);
    // Un lien vers le lot de cet arbre : refusé, sans rien regarder dedans (le nom n'y existe pas).
    symlinkSync(LOT, join(d, 'lien-lot'));
    assert.throws(() => lireLesTextes(join(d, 'lien-lot', 'inexistant.json')), /le lot du jeu/);
    // Un segment voisin n'est pas un lot : le fichier est lu, et pris.
    const voisin = join(d, 'voisin', 'jeu', 'textes-anciens');
    mkdirSync(voisin, { recursive: true });
    writeFileSync(join(voisin, 't.json'), JSON_VALIDE);
    assert.equal(lireLesTextes(join(voisin, 't.json')).inventes, false);
  });
});

test('le chemin réel : liens résolus, la suite qui n’existe pas ajoutée telle quelle', () => {
  dansUnDossier((d) => {
    mkdirSync(join(d, 'vrai'));
    symlinkSync(join(d, 'vrai'), join(d, 'lien'));
    assert.equal(cheminReel(join(d, 'lien', 'pas', 'encore')), join(d, 'vrai', 'pas', 'encore'));
    assert.equal(cheminReel(join(d, 'lien')), join(d, 'vrai'));
  });
});

test('le dossier des options ne touche ni celui des captures, ni celui du dépôt, dans aucun sens', () => {
  dansUnDossier((d) => {
    const c = join(d, 'captures');
    mkdirSync(c);
    // Accepté : un dossier à côté, y compris un nom qui commence par deux points, à côté.
    verifierLeDossierDesOptions(c, join(d, 'options'));
    verifierLeDossierDesOptions(c, join(d, '..options'));
    // Refusé : le même, dedans (y compris « ..options » dedans), autour, ou par un lien.
    for (const o of [c, join(c, 'options'), join(c, '..options'), join(c, 'ecrans'), d]) {
      assert.throws(() => verifierLeDossierDesOptions(c, o), /touche le dossier des captures/, o);
    }
    symlinkSync(c, join(d, 'lien-captures'));
    assert.throws(() => verifierLeDossierDesOptions(c, join(d, 'lien-captures', 'options')), /touche le dossier des captures/);
    assert.throws(() => verifierLeDossierDesOptions(join(d, 'lien-captures'), join(c, 'options')), /touche le dossier des captures/);
    // Le dossier du dépôt, ou dedans : celui de cet arbre, ou celui d'un autre, quelle qu'en soit la casse.
    const autre = join(d, 'autre-arbre', 'docs', 'etape-6', 'sortie', 'captures');
    for (const o of [DOSSIER_DU_DEPOT, join(DOSSIER_DU_DEPOT, 'options'), autre, join(autre, 'options'), join(d, 'Docs', 'Etape-6', 'Sortie', 'Captures')]) {
      assert.throws(() => verifierLeDossierDesOptions(c, o), /touche le dossier du dépôt/, o);
    }
    // Un dossier voisin n'est pas celui du dépôt.
    verifierLeDossierDesOptions(c, join(d, 'autre-arbre', 'docs', 'etape-6', 'sortie', 'captures-anciennes'));
  });
});

test('des captures aux textes inventés ne s’écrivent pas dans le dossier du dépôt', () => {
  assert.equal(estLeDossierDuDepot(DOSSIER_DU_DEPOT), true);
  assert.throws(() => verifierLaSortie(DOSSIER_DU_DEPOT, true), /dossier du dépôt/);
  verifierLaSortie(DOSSIER_DU_DEPOT, false);
  dansUnDossier((d) => {
    verifierLaSortie(join(d, 'captures'), true);
    symlinkSync(DOSSIER_DU_DEPOT, join(d, 'lien-depot'));
    assert.throws(() => verifierLaSortie(join(d, 'lien-depot'), true), /dossier du dépôt/);
    // Le dossier du dépôt d'un autre arbre, quelle qu'en soit la casse, et un lien vers lui.
    const autre = join(d, 'autre-arbre', 'docs', 'etape-6', 'sortie', 'captures');
    mkdirSync(autre, { recursive: true });
    for (const x of [autre, join(d, 'casse', 'DOCS', 'Etape-6', 'sortie', 'Captures')]) {
      assert.equal(estLeDossierDuDepot(x), true, x);
      assert.throws(() => verifierLaSortie(x, true), /dossier du dépôt/, x);
      verifierLaSortie(x, false);
    }
    symlinkSync(autre, join(d, 'lien-autre'));
    assert.throws(() => verifierLaSortie(join(d, 'lien-autre'), true), /dossier du dépôt/);
    assert.equal(estLeDossierDuDepot(join(d, 'autre-arbre', 'docs', 'etape-6', 'sortie')), false);
  });
});

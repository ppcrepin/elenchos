// Les contrôles du fichier des textes (src/serveur/controles-textes.ts ; jeu/textes/FORMAT.md, partie 7), le
// calendrier et les réglages des textes (src/serveur/textes.ts), l'outil en ligne de commande
// (outils/controle-textes.ts). Étape 2, travail 2-1. Sans base. Aucun texte d'un lot : l'exemple de FORMAT.md et un
// lot entièrement inventé (outils/lot-invente.ts), qu'un test casse règle par règle.

import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, test } from 'node:test';
import type { FichierTextes, TexteDuLot } from '../../src/contrat.ts';
import {
  ASSEMBLEE_PRECEDENTE, CONTROLES, comptesDuVerdict, controlerFichierTextes, controlerLot, DEBUT_DE_L_ASSEMBLEE_ACTUELLE,
  deLAssembleePrecedente, DELAI_DU_VOTE_AU_SERVICE, empreinteDuTexte, EQUIVALENCES_DES_GROUPES, estBloquant, jourDuService, jsonCanonique,
  lireConfirmations, lireOrganes, ligneDuConstat, moisAvant, ordreDesRaisons, type Controle, type OptionsControle,
  type Verdict,
} from '../../src/serveur/controles-textes.ts';
import {
  fermetureDuTexte, importerLot, jourADeviner, jourARepondre, jourDeJeuDuRang, lireReglagesTextes, LOT_EN_LIGNE, LOT_LOCAL,
  ouvertureDuTexte, RACINE_DU_JEU, rangDuJourDeJeu, revelationDuTexte, texteOuvert,
} from '../../src/serveur/textes.ts';
import { ajouterJours, instantParis } from '../../src/serveur/horloge.ts';
import { controlerLesTextes } from '../../outils/controle-textes.ts';
import { lotInvente } from '../../outils/lot-invente.ts';
import { readFileSync } from 'node:fs';

const P = '2027-02-15'; // un lundi
const EXEMPLE = readFileSync(join(RACINE_DU_JEU, 'textes', 'exemple.json'));

/** Une copie du lot, changée par `f`, chaque empreinte recalculée (sauf si `garder` le demande). */
function muter(lot: FichierTextes, f: (l: { -readonly [K in keyof FichierTextes]: any }) => void, garder = false): FichierTextes {
  const copie = structuredClone(lot) as any;
  f(copie);
  if (!garder) for (const t of copie.textes) t.empreinte = empreinteDuTexte(t);
  return copie as FichierTextes;
}
const texte = (l: any, id: string): any => l.textes.find((t: any) => t.id === id);
const jour = (l: any, rang: number): any => l.textes.find((t: any) => t.role === 'jour' && t.rang === rang);
/** Le vote d'un texte daté de `date` : le dépôt le précède de 40 jours, les séances des raisons tombent le même jour
 *  (C8 : ni dépôt ni séance après le vote). */
const voteLe = (t: any, date: string): void => {
  t.vote.date = date;
  t.auteur.depot = ajouterJours(date, -40);
  for (const r of t.raisons) r.source.date = date;
};
/** Un texte de l'Assemblée précédente (D-197, point 2), voté le `date` : marqué `scrutin.legislature` = 16, son lien du
 *  scrutin suit (C7) ; les groupes de ses raisons sont ceux de la législature 16, sous les mêmes libellés que ceux du lot
 *  (une ligne de `groupes` par libellé et par législature, C15), d'identifiant « PO16 » suivi des chiffres de la ligne
 *  du lot (`EQUIVALENCES_INVENTEES`). */
const versLaPrecedente = (l: any, t: any, date: string): void => {
  t.scrutin.legislature = ASSEMBLEE_PRECEDENTE.legislature;
  t.lienScrutin = `https://www.assemblee-nationale.fr/dyn/16/scrutins/${t.scrutin.numero}`;
  voteLe(t, date);
  for (const r of t.raisons) {
    if (r.depute.groupe === null || l.groupes.some((g: any) => g.legislature === 16 && g.libelle === r.depute.groupe)) continue;
    const actuel = l.groupes.find((g: any) => g.chambre === 'assemblee' && g.legislature === 99 && g.libelle === r.depute.groupe);
    l.groupes.push({ libelle: r.depute.groupe, chambre: 'assemblee', legislature: 16, identifiant: `PO16${actuel.identifiant.slice(2)}` });
  }
};
/** La table d'équivalence des tests (C22) : chaque groupe de la législature 16 de `versLaPrecedente` vers la ligne du même
 *  libellé dans la législature du lot inventé. Les lots inventés ont tous les mêmes groupes. */
const EQUIVALENCES_INVENTEES = lotInvente().groupes.filter((g) => g.chambre === 'assemblee')
  .map((g) => ({ precedente: `PO16${g.identifiant.slice(2)}`, actuelle: g.identifiant }));
const avecEquivalences = (o: OptionsControle): OptionsControle => ({ equivalencesDesGroupes: EQUIVALENCES_INVENTEES, ...o });
/** Les rangs de `a` à `b`, compris. */
const rangs = (a: number, b: number): number[] => Array.from({ length: b - a + 1 }, (_x, i) => a + i);

function controles(v: Verdict, sorte: 'bloquant' | 'a_confirmer' | 'note' = 'bloquant'): Set<Controle> {
  return new Set(v.constats.filter((x) => (sorte === 'bloquant' ? estBloquant(x) && x.sorte === 'bloquant' : x.sorte === sorte && (sorte !== 'a_confirmer' || !x.confirme))).map((x) => x.controle));
}
/** Le verdict échoue, et le contrôle attendu est parmi les bloquants. */
function refuse(lot: FichierTextes, ctrl: Controle, o: OptionsControle = { premierJour: P }): Verdict {
  const v = controlerLot(lot, avecEquivalences(o));
  assert.equal(v.ok, false, `${ctrl} : le verdict devait échouer`);
  assert.ok(controles(v).has(ctrl), `${ctrl} attendu, constats : ${v.constats.map(ligneDuConstat).join(' / ')}`);
  return v;
}
/** C25 : l'endroit du septième texte d'une commission, calculé ici sans le code du serveur (FORMAT.md, partie 10) :
 *  l'identifiant de la commission, « septieme », puis les huit premiers caractères du SHA-256 des identifiants des sept
 *  textes, triés et joints par des virgules. */
const endroitDuSeptieme = (commission: string, ids: readonly string[]): string =>
  `${commission}:septieme:${createHash('sha256').update([...ids].sort().join(','), 'utf8').digest('hex').slice(0, 8)}`;
/** Les identifiants des textes d'une commission dans la première fenêtre (textes d'entrée et rangs 1 à 28). */
const premiereFenetre = (l: FichierTextes, libelle: string): string[] => l.textes
  .filter((t) => t.commission === libelle && (t.role === 'entree' || (t.role === 'jour' && t.rang <= 28))).map((t) => t.id);
function aConfirmer(lot: FichierTextes, ctrl: Controle, o: OptionsControle = { premierJour: P }): Verdict {
  const v = controlerLot(lot, avecEquivalences(o));
  assert.equal(v.ok, false, `${ctrl} : sans confirmation, le verdict échoue`);
  assert.ok(controles(v, 'a_confirmer').has(ctrl), `${ctrl} à confirmer attendu : ${v.constats.map(ligneDuConstat).join(' / ')}`);
  assert.ok(!v.constats.some((x) => x.sorte === 'bloquant'), 'aucun bloquant');
  return v;
}

describe('le format et les empreintes', () => {
  test('exemple.json passe tous les contrôles d’un texte, sans aucun constat, et ses deux empreintes sont celles de FORMAT.md', () => {
    const v = controlerFichierTextes(EXEMPLE);
    assert.equal(v.ok, true);
    // Un exemple ne passe pas les contrôles du lot (C4 : deux textes seulement) : ils ne tournent pas sur lui.
    assert.equal(v.constats.length, 0, v.constats.map(ligneDuConstat).join(' / '));
    const lot = JSON.parse(EXEMPLE.toString('utf8')) as FichierTextes;
    for (const t of lot.textes) assert.equal(v.empreintes.get(t.id), t.empreinte);
  });

  test('le lot inventé passe les 32 contrôles, avec deux notes seulement (jours couverts, groupes pris dans le fichier)', () => {
    const v = controlerLot(lotInvente(), { premierJour: P });
    assert.equal(v.ok, true, v.constats.map(ligneDuConstat).join(' / '));
    assert.deepEqual(v.constats.map((x) => `${x.controle}:${x.sorte}`).sort(), ['C22:note', 'C4:note']);
  });

  test('le JSON canonique : clés triées, aucune espace, entiers, chaînes en NFC ; l’empreinte ignore son propre champ', () => {
    assert.equal(jsonCanonique({ b: 1, a: [true, null, 'é'], c: { z: 'x', y: -2 } }), '{"a":[true,null,"é"],"b":1,"c":{"y":-2,"z":"x"}}');
    assert.equal(jsonCanonique('e\u0301'), '"é"');
    assert.throws(() => jsonCanonique(1.5));
    const t = { id: 'T01', empreinte: 'quoi que ce soit' };
    assert.equal(empreinteDuTexte(t), empreinteDuTexte({ id: 'T01' }));
  });

  test('l’ordre des raisons ne dépend que des deux identifiants (FORMAT.md, partie 4)', () => {
    const o = ordreDesRaisons('T04', ['r1', 'r2', 'r3', 'r4']);
    assert.deepEqual([...o].sort(), ['r1', 'r2', 'r3', 'r4']);
    assert.deepEqual(ordreDesRaisons('T04', ['r4', 'r3', 'r2', 'r1']), o);
    assert.notDeepEqual(ordreDesRaisons('T05', ['r1', 'r2', 'r3', 'r4']), o, 'deux textes, deux ordres (ici)');
  });
});

describe('A. la forme (C1 à C11)', () => {
  const lot = lotInvente();
  test('C1 : clé en trop, clé manquante, mauvais type, trois lignes, quatre raisons, format, octets', () => {
    refuse(muter(lot, (l) => { texte(l, 'T05').voix = 12; }), 'C1');
    refuse(muter(lot, (l) => { delete texte(l, 'T05').commission; }), 'C1');
    refuse(muter(lot, (l) => { texte(l, 'T05').rang = '2'; }), 'C1');
    refuse(muter(lot, (l) => { texte(l, 'T05').lignes.pop(); }), 'C1');
    refuse(muter(lot, (l) => { texte(l, 'T05').raisons.pop(); }), 'C1');
    refuse(muter(lot, (l) => { l.format = 'elenchos-textes/2'; }), 'C1');
    refuse(muter(lot, (l) => { l.lot.etat = 'presque'; }), 'C1');
    refuse(muter(lot, (l) => { (l as any).surplus = true; }), 'C1');
    refuse(muter(lot, (l) => { texte(l, 'T05').auteur = { type: 'maire', depot: '2026-01-01' }; }), 'C1');
    refuse(muter(lot, (l) => { texte(l, 'T05').erratum = { date: '2027-01-01', sorte: 'autre', texte: 'Corrigé.' }; }), 'C1');
    for (const octets of [Buffer.concat([Buffer.from([0xef, 0xbb, 0xbf]), EXEMPLE]), Buffer.from([0x7b, 0xff, 0x7d]), Buffer.from('{ pas du json')]) {
      const v = controlerFichierTextes(octets);
      assert.equal(v.ok, false);
      assert.deepEqual([...controles(v)], ['C1']);
    }
  });

  test('C1 : `commission` à null pour une résolution, et pour elle seule (arbitrage de l’équipe, octobre 2026)', () => {
    // Le texte du jour de rang 5 (adopté, proposé par un député) devient une résolution sans commission : le lot passe.
    const enResolution = (t: any) => { t.vote.objet = 'resolution'; t.vote.etape = 'aucune'; };
    const v = controlerLot(muter(lot, (l) => { enResolution(jour(l, 5)); jour(l, 5).commission = null; }), { premierJour: P });
    assert.equal(v.ok, true, v.constats.map(ligneDuConstat).join(' / '));
    assert.deepEqual(v.constats.map((x) => `${x.controle}:${x.sorte}`).sort(), ['C22:note', 'C4:note']);
    // Une résolution peut aussi garder sa commission.
    assert.equal(controlerLot(muter(lot, (l) => { enResolution(jour(l, 5)); }), { premierJour: P }).ok, true);
    // Un autre texte sans commission est refusé : un texte, un texte d'entrée, une résolution dont l'objet du vote est
    // illisible.
    const sans = refuse(muter(lot, (l) => { jour(l, 5).commission = null; }), 'C1');
    assert.ok(sans.constats.some((x) => x.controle === 'C1' && x.texte === 'T08' && x.ou === 'commission' && x.motif === 'commission absente'),
      sans.constats.map(ligneDuConstat).join(' / '));
    refuse(muter(lot, (l) => { texte(l, 'T02').commission = null; }), 'C1');
    refuse(muter(lot, (l) => { jour(l, 5).commission = null; jour(l, 5).vote.objet = 'resolutions'; }), 'C1');
    refuse(muter(lot, (l) => { jour(l, 5).commission = null; delete jour(l, 5).vote; }), 'C1');
    // L'exemple de FORMAT.md, son texte du jour en résolution sans commission : les contrôles d'un texte passent.
    const ex = JSON.parse(EXEMPLE.toString('utf8'));
    const t = ex.textes.find((x: any) => x.role === 'jour');
    t.vote = { ...t.vote, objet: 'resolution', etape: 'aucune', suite: null, rejetDeProcedure: false };
    t.commission = null;
    t.empreinte = empreinteDuTexte(t);
    const ve = controlerFichierTextes(Buffer.from(JSON.stringify(ex)));
    assert.equal(ve.ok, true, ve.constats.map(ligneDuConstat).join(' / '));
  });

  test('C2 : NFC, espaces, caractères de contrôle et invisibles, insécables, apostrophe courbe, marques de travail', () => {
    for (const mauvais of ['Robots e\u0301tranges', ' Robots', 'Robots ', 'Robots  rouges', 'Robots\tbleus', 'Robots\u200brouges',
      'Robots\u00a0rouges', 'Robots\u202frouges', 'Robots l’été', 'Robots A_ECRIRE', 'Robots TODO', 'Robots [x]']) {
      refuse(muter(lot, (l) => { texte(l, 'T05').titre = mauvais; }), 'C2');
    }
    // Partout dans le fichier, extraits et listes fermées compris.
    refuse(muter(lot, (l) => { texte(l, 'T05').raisons[0].source.extrait = 'Il l’a dit.'; }), 'C2');
    refuse(muter(lot, (l) => { l.commissions[0].libelle += ' '; }), 'C2');
    // Les guillemets sont permis à l'intérieur d'une raison.
    assert.equal(controlerLot(muter(lot, (l) => { texte(l, 'T05').raisons[0].texte = 'Ils ont dit « non » trop vite.'; }), { premierJour: P }).ok, true);
  });

  test('C3 : identifiant, doublon, rang contigu, raisons r1 à r4', () => {
    refuse(muter(lot, (l) => { texte(l, 'T05').id = 'T5'; }), 'C3');
    refuse(muter(lot, (l) => { texte(l, 'T05').id = 'T04'; }), 'C3');
    refuse(muter(lot, (l) => { jour(l, 10).rang = 99; }), 'C3');
    refuse(muter(lot, (l) => { texte(l, 'T05').raisons[3].id = 'r1'; }), 'C3');
    refuse(muter(lot, (l) => { texte(l, 'T05').role = 'jours'; }), 'C3');
  });

  test('C4 : trois textes d’entrée, au moins 56 du jour, au moins trois de réserve', () => {
    refuse(lotInvente({ jours: 55 }), 'C4');
    refuse(lotInvente({ reserves: 2 }), 'C4');
    refuse(muter(lot, (l) => { texte(l, 'T03').role = 'reserve'; texte(l, 'T03').rang = 4; }), 'C4');
    assert.equal(controlerLot(lotInvente({ jours: 56 }), { premierJour: P }).ok, true);
  });

  test('C5 : les longueurs, en points de code', () => {
    const n = (k: number) => 'é'.repeat(k);
    assert.equal(controlerLot(muter(lot, (l) => { texte(l, 'T05').titre = n(60); }), { premierJour: P }).ok, true);
    refuse(muter(lot, (l) => { texte(l, 'T05').titre = n(61); }), 'C5');
    refuse(muter(lot, (l) => { texte(l, 'T05').lignes[1] = n(91); }), 'C5');
    refuse(muter(lot, (l) => { texte(l, 'T05').raisons[1].texte = n(110) + '.'; }), 'C5');
    refuse(muter(lot, (l) => { texte(l, 'T05').raisons[1].source.extrait = n(601); }), 'C5');
    refuse(muter(lot, (l) => { texte(l, 'T05').raisons[1].depute.nom = 'B' + n(60); }), 'C5');
    // Une commission autrice garde son libellé entier, jusqu'à 320 points de code (demande de Contenu, 21 décembre
    // 2026) ; la commission du texte, jamais affichée, jusqu'à 400. T03 a une commission pour autrice (lot inventé).
    const renommer = (k: number) => (l: any) => {
      const long = 'commission ' + n(k - 'commission '.length);
      const ancien = texte(l, 'T03').auteur.libelle;
      for (const t of l.textes) { if (t.commission === ancien) t.commission = long; if (t.auteur.type === 'commission' && t.auteur.libelle === ancien) t.auteur.libelle = long; }
      for (const x of l.commissions) if (x.libelle === ancien) x.libelle = long;
    };
    assert.equal(texte(lot, 'T03').auteur.type, 'commission');
    assert.equal(controlerLot(muter(lot, renommer(320)), { premierJour: P }).ok, true);
    const v = refuse(muter(lot, renommer(321)), 'C5');
    assert.ok(v.constats.some((x) => x.controle === 'C5' && x.ou === 'auteur.libelle'), 'C5 sur auteur.libelle');
    assert.ok(!v.constats.some((x) => x.controle === 'C5' && x.ou !== 'auteur.libelle'), 'la commission du texte et la liste tiennent jusqu’à 400');
    const w = refuse(muter(lot, (l) => { renommer(401)(l); }), 'C5');
    assert.ok(w.constats.some((x) => x.controle === 'C5' && /commissions\[\d\]\.libelle/.test(x.ou ?? '')), 'C5 sur la liste au-delà de 400');
  });

  test('C6 : un titre à deux-points, une raison sans ponctuation finale ou entre guillemets', () => {
    refuse(muter(lot, (l) => { texte(l, 'T05').titre = 'Robots : la suite'; }), 'C6');
    refuse(muter(lot, (l) => { texte(l, 'T05').raisons[0].texte = 'Les habitants y gagneraient'; }), 'C6');
    refuse(muter(lot, (l) => { texte(l, 'T05').raisons[0].texte = '« Les habitants y gagneraient. »'; }), 'C6');
    assert.equal(controlerLot(muter(lot, (l) => { texte(l, 'T05').raisons[0].texte = 'Qui paiera ?'; }), { premierJour: P }).ok, true);
  });

  test('C7 : le lien du scrutin et les adresses des sources', () => {
    refuse(muter(lot, (l) => { texte(l, 'T05').lienScrutin = 'https://www.assemblee-nationale.fr/dyn/99/scrutins/1'; }), 'C7');
    refuse(muter(lot, (l) => { texte(l, 'T05').raisons[0].source.adresse = 'https://exemple.invalid/compte-rendu'; }), 'C7');
    refuse(muter(lot, (l) => { texte(l, 'T05').raisons[0].source.adresse += '?suivi=1'; }), 'C7');
    assert.equal(controlerLot(muter(lot, (l) => { texte(l, 'T05').raisons[0].source.adresse += '#p42'; }), { premierJour: P }).ok, true);
  });

  test('C8 : dates valides, dépôt et séance avant le vote', () => {
    refuse(muter(lot, (l) => { texte(l, 'T05').vote.date = '2026-02-30'; }), 'C8');
    refuse(muter(lot, (l) => { texte(l, 'T05').auteur.depot = '2027-01-30'; }), 'C8');
    refuse(muter(lot, (l) => { const t = texte(l, 'T05'); t.raisons[2].source.date = jourSuivant(t.vote.date); }), 'C8');
  });

  test('C9 : les combinaisons du vote (simulation.md §7.9, simulation-2.md §7.10)', () => {
    const vote = (v: object) => muter(lot, (l) => { Object.assign(texte(l, 'T05').vote, v); });
    refuse(vote({ issue: 'adopte', etape: 'aucune' }), 'C9');
    refuse(vote({ objet: 'article', issue: 'rejete', etape: 'navette' }), 'C9');
    refuse(vote({ objet: 'amendement', issue: 'adopte', etape: 'definitif' }), 'C9');
    refuse(vote({ objet: 'resolution', issue: 'adopte', etape: 'navette' }), 'C9');
    refuse(vote({ objet: 'motion', issue: 'adopte', etape: 'aucune' }), 'C9');
    refuse(vote({ objet: 'amendement', issue: 'rejete', etape: 'aucune', suite: 'texte_tombe' }), 'C9');
    refuse(vote({ objet: 'article', issue: 'adopte', etape: 'aucune', suite: 'texte_tombe' }), 'C9');
    refuse(vote({ objet: 'texte', issue: 'rejete', etape: 'aucune', suite: 'texte_tombe' }), 'C9');
    // Un amendement adopté qui fait tomber le texte entier (arbitrage de l'équipe, 20 décembre 2026) : le texte ne va
    // pas au Sénat, l'étape est donc `aucune`.
    refuse(vote({ objet: 'amendement', issue: 'adopte', etape: 'navette', suite: 'texte_tombe' }), 'C9');
    refuse(vote({ rejetDeProcedure: true }), 'C9');
    for (const ok of [{ objet: 'article', issue: 'rejete', etape: 'aucune', suite: 'texte_tombe' },
      { objet: 'amendement', issue: 'adopte', etape: 'aucune', suite: 'texte_tombe' },
      { objet: 'amendement', issue: 'adopte', etape: 'navette', suite: 'texte_retire' }]) {
      assert.ok(!controles(controlerLot(vote(ok), { premierJour: P })).has('C9'), JSON.stringify(ok));
    }
    // Une motion de rejet de procédure : permise, et elle ne compte pas comme un rejet (C19 à C21).
    assert.ok(!controles(controlerLot(vote({ objet: 'motion', issue: 'rejete', etape: 'aucune', rejetDeProcedure: true }), { premierJour: P })).has('C9'));
  });

  test('C10 : un scrutin ou un titre en double', () => {
    refuse(muter(lot, (l) => { texte(l, 'T06').scrutin = { ...texte(l, 'T05').scrutin }; texte(l, 'T06').lienScrutin = texte(l, 'T05').lienScrutin; }), 'C10');
    refuse(muter(lot, (l) => { texte(l, 'T06').titre = texte(l, 'T05').titre; }), 'C10');
  });

  test('C11 : une empreinte fausse', () => {
    refuse(muter(lot, (l) => { texte(l, 'T05').empreinte = '0'.repeat(64); }, true), 'C11');
    refuse(muter(lot, (l) => { texte(l, 'T05').titre = 'Robots changés après coup'; }, true), 'C11');
  });
});

describe('B. un texte (C12 à C18)', () => {
  const lot = lotInvente();
  test('C12 : la tension et le sens', () => {
    refuse(muter(lot, (l) => { texte(l, 'T05').tension = 'X'; }), 'C12');
    refuse(muter(lot, (l) => { texte(l, 'T05').sens = 2; }), 'C12');
  });

  test('C13 : deux raisons de chaque côté, une attendue au moins de chaque côté, autant d’inattendues des deux côtés (D-034)', () => {
    refuse(muter(lot, (l) => { texte(l, 'T05').raisons[2].cote = 'pour'; }), 'C13');
    // « pour » : deux inattendues (pratique et croisée), aucune attendue.
    refuse(muter(lot, (l) => { const t = texte(l, 'T05'); t.raisons[0].pole = 1 - t.sens; }), 'C13');
    // « contre » sans inattendue, « pour » avec une : inégales.
    refuse(muter(lot, (l) => { const t = texte(l, 'T05'); t.raisons[3].pole = 1 - t.sens; }), 'C13');
    refuse(muter(lot, (l) => { texte(l, 'T05').raisons[3].pole = 'peut-être'; }), 'C13');
    // Aucune inattendue des deux côtés : permis.
    assert.ok(!controles(controlerLot(muter(lot, (l) => {
      const t = texte(l, 'T05'); t.raisons[1].pole = t.sens; t.raisons[3].pole = 1 - t.sens;
    }), { premierJour: P })).has('C13'));
  });

  test('C14 : quatre groupes différents, un non-inscrit au plus', () => {
    refuse(muter(lot, (l) => { const t = texte(l, 'T05'); t.raisons[1].depute.groupe = t.raisons[0].depute.groupe; }), 'C14');
    refuse(muter(lot, (l) => { const t = texte(l, 'T05'); t.raisons[0].depute.groupe = null; t.raisons[1].depute.groupe = null; }), 'C14');
  });

  test('C15 : les listes fermées des groupes et des commissions, la chambre, le sénateur, le sigle, l’open data', () => {
    refuse(muter(lot, (l) => { texte(l, 'T05').raisons[0].depute.groupe = 'Groupe inventé des Peupliers'; }), 'C15');
    refuse(muter(lot, (l) => { texte(l, 'T05').commission = 'commission inventée numéro 9'; }), 'C15');
    refuse(muter(lot, (l) => { l.groupes.push({ libelle: 'Groupe inventé des Ifs', chambre: 'assemblee', legislature: 99, identifiant: 'PO000099' }); }), 'C15');
    refuse(muter(lot, (l) => { texte(l, 'T05').auteur = { type: 'senateur', nom: 'Bruno Fictif', feminin: false, groupe: null, depot: texte(l, 'T05').auteur.depot }; }), 'C15');
    refuse(muter(lot, (l) => {
      const ancien = l.groupes[0].libelle;
      l.groupes[0].libelle = 'GIA';
      for (const t of l.textes) for (const r of t.raisons) if (r.depute.groupe === ancien) r.depute.groupe = 'GIA';
      for (const t of l.textes) if (t.auteur.groupe === ancien) t.auteur.groupe = 'GIA';
    }), 'C15');
    refuse(muter(lot, (l) => { l.commissions[0].libelle = 'Commission inventée'; for (const t of l.textes) { if (t.commission === 'commission inventée numéro 1') t.commission = 'Commission inventée'; if (t.auteur.libelle === 'commission inventée numéro 1') t.auteur.libelle = 'Commission inventée'; } }), 'C15');
    // Avec la copie de l'open data : le libellé de chaque groupe est celui de son organe.
    const organes = { groupes: lot.groupes.map((g) => ({ ...g })) };
    assert.equal(controlerLot(lot, { premierJour: P, organes }).ok, true);
    refuse(lot, 'C15', { premierJour: P, organes: { groupes: organes.groupes.map((g, i) => (i === 0 ? { ...g, libelle: 'Autre libellé' } : g)) } });
    refuse(lot, 'C15', { premierJour: P, organes: { groupes: organes.groupes.slice(1) } });
    // L'apostrophe : le fichier l'écrit droite (C2), la copie de l'open data parfois courbe ; ce seul écart est permis.
    const avecApostrophe = muter(lot, (l) => {
      const ancien = l.groupes[0].libelle;
      l.groupes[0].libelle = "Groupe inventé de l'Essai";
      for (const t of l.textes) for (const r of t.raisons) if (r.depute.groupe === ancien) r.depute.groupe = l.groupes[0].libelle;
      for (const t of l.textes) if (t.auteur.groupe === ancien) t.auteur.groupe = l.groupes[0].libelle;
    });
    const copie = (libelle: string) => ({ groupes: avecApostrophe.groupes.map((g, i) => (i === 0 ? { ...g, libelle } : { ...g })) });
    assert.equal(controlerLot(avecApostrophe, { premierJour: P, organes: copie("Groupe inventé de l'Essai") }).ok, true);
    assert.equal(controlerLot(avecApostrophe, { premierJour: P, organes: copie('Groupe inventé de l’Essai') }).ok, true);
    refuse(avecApostrophe, 'C15', { premierJour: P, organes: copie('Groupe inventé de l’essai') });
    refuse(muter(avecApostrophe, (l) => { l.groupes[0].libelle = 'Groupe inventé de l’Essai'; }), 'C2');
  });

  test('C16 : l’élision, à confirmer ; un nom en H ou en Y toujours à confirmer', () => {
    const v = aConfirmer(muter(lot, (l) => { texte(l, 'T05').raisons[0].depute.elision = "d'"; texte(l, 'T05').raisons[0].depute.nom = 'Bruno Fictif'; }), 'C16');
    // Confirmé par Contenu : le verdict passe.
    const cles = new Set(v.constats.filter((x) => x.cle !== null).map((x) => x.cle as string));
    assert.equal(controlerLot(muter(lot, (l) => { texte(l, 'T05').raisons[0].depute.elision = "d'"; texte(l, 'T05').raisons[0].depute.nom = 'Bruno Fictif'; }), { premierJour: P, confirmations: cles }).ok, true);
    aConfirmer(muter(lot, (l) => { texte(l, 'T05').raisons[0].depute.nom = 'Hugo Fictif'; texte(l, 'T05').raisons[0].depute.elision = 'de'; }), 'C16');
    refuse(muter(lot, (l) => { texte(l, 'T05').raisons[0].depute.elision = 'du'; }), 'C16');
  });

  test('C17 : aucun mot de valeur dans une raison, sauf les noms propres de la liste fermée', () => {
    for (const mot of ['la sécurité', 'des libertés', 'le mérite', 'le marché', 'une décision locale', 'les élus nationaux', "l'État",
      'le secteur privé', 'ce changement']) {
      aConfirmer(muter(lot, (l) => { texte(l, 'T05').raisons[0].texte = `Cela touche ${mot}.`; }), 'C17');
    }
    for (const permis of ["Le Conseil d'État l'a déjà jugé.", 'Les États-Unis le font déjà.', "L'Assemblée nationale a déjà voté.", 'Cet état de fait dure.']) {
      assert.equal(controlerLot(muter(lot, (l) => { texte(l, 'T05').raisons[0].texte = permis; }), { premierJour: P }).ok, true, permis);
    }
  });

  test('C18 : les pays et les nationalités du titre et des lignes sont relevés', () => {
    aConfirmer(muter(lot, (l) => { texte(l, 'T05').titre = 'Robots venus de Chine'; }), 'C18');
    aConfirmer(muter(lot, (l) => { texte(l, 'T05').lignes[2] = 'Les travailleurs algériens seraient concernés.'; }), 'C18');
    assert.equal(controlerLot(muter(lot, (l) => { texte(l, 'T05').titre = 'Robots au chili doux'; }), { premierJour: P }).ok, true);
  });
});

describe('C. le lot (C19 à C29)', () => {
  const lot = lotInvente();
  test('C19 : trois tensions d’entrée différentes, au moins un rejet (un rejet de procédure ne compte pas)', () => {
    refuse(muter(lot, (l) => { texte(l, 'T02').tension = 'S'; }), 'C19');
    refuse(muter(lot, (l) => { Object.assign(texte(l, 'T02').vote, { objet: 'motion', issue: 'rejete', etape: 'aucune', rejetDeProcedure: true }); }), 'C19');
  });

  test('C20 : sur 28 textes du jour glissants, de 10 à 18 rejets (D-028) ; note : les échanges avec la réserve hors bornes', () => {
    // Rangs 2 à 10 : cinq rejets deviennent des adoptions ; la première fenêtre tombe à 9 rejets.
    const peu = muter(lot, (l) => { for (const r of [2, 4, 6, 8, 10]) Object.assign(jour(l, r).vote, { issue: 'adopte', etape: 'navette' }); });
    const v = refuse(peu, 'C20');
    assert.ok(v.constats.some((x) => x.controle === 'C20' && x.sorte === 'note'), 'la note des échanges');
    // Un rejet de procédure ne compte pas comme un rejet.
    refuse(muter(lot, (l) => { for (const r of [2, 4, 6, 8, 10]) Object.assign(jour(l, r).vote, { objet: 'motion', rejetDeProcedure: true }); }), 'C20');
  });

  test('C21 : une forme reconnaissable (premier mot du titre, objet du vote) n’annonce pas le vote ; le constat ne cite jamais le mot', () => {
    const v = refuse(muter(lot, (l) => {
      for (const r of [1, 3, 5]) jour(l, r).titre = `Tramways de l'essai numéro ${r}`;
    }), 'C21');
    assert.ok(!JSON.stringify(v.constats).toLowerCase().includes('tramways'));
    refuse(muter(lot, (l) => { for (const r of [2, 4, 6]) Object.assign(jour(l, r).vote, { objet: 'amendement' }); }), 'C21');
  });

  test('C22 : chaque groupe fournit de 2/3 à 4/3 de la part égale des raisons ; un groupe absent compte zéro avec l’open data', () => {
    refuse(muter(lot, (l) => {
      for (const t of l.textes.filter((x: any) => x.role !== 'reserve').slice(0, 30)) {
        if (t.raisons.some((r: any) => r.depute.groupe === l.groupes[0].libelle)) continue;
        t.raisons[0].depute.groupe = l.groupes[0].libelle;
      }
    }), 'C22');
    const organes = { groupes: [...lot.groupes, { libelle: 'Groupe inventé des Ifs', chambre: 'assemblee' as const, legislature: 99, identifiant: 'PO000099' }] };
    const v = refuse(lot, 'C22', { premierJour: P, organes });
    assert.ok(v.constats.some((x) => x.controle === 'C22' && x.ou?.endsWith('PO000099')));
  });

  test('C23 : autant de sens 0 que de sens 1 par tension, à un près ; « T » à 3 pour 1 au plus (D-064)', () => {
    // Changer le sens d'un texte retourne aussi les pôles de ses raisons, pour que C13 tienne.
    const sensDe = (tension: string, sens: number[]) => muter(lot, (l) => {
      l.textes.filter((x: any) => x.role === 'jour' && x.tension === tension).slice(0, 7).forEach((t: any, i: number) => {
        const s = sens[i] as number;
        if (t.sens === s) return;
        t.sens = s;
        for (const r of t.raisons) if (r.pole !== 'aucun') r.pole = 1 - r.pole;
      });
    });
    refuse(sensDe('S', [0, 0, 0, 0, 0, 1, 1]), 'C23');
    // « T » : 5 « changement » pour 2 « tradition » passe ; 7 pour 0 échoue ; l'exception ne vaut que dans un sens.
    assert.ok(!controles(controlerLot(sensDe('T', [1, 1, 1, 1, 1, 0, 0]), { premierJour: P })).has('C23'));
    refuse(sensDe('T', [1, 1, 1, 1, 1, 1, 1]), 'C23');
    refuse(sensDe('T', [0, 0, 0, 0, 0, 1, 1]), 'C23');
    refuse(sensDe('EP', [1, 1, 1, 1, 1, 0, 0]), 'C23');
  });

  test('C24 : la répartition des tensions et jamais la même deux jours de suite, à confirmer', () => {
    // Les rangs 2 et 9 échangés : « S » deux jours de suite (rangs 1 et 2). D'autres équilibres bougent aussi ; on ne
    // regarde ici que C24, qui est à confirmer, et que sa confirmation lève.
    const deuxFois = muter(lot, (l) => { const b = jour(l, 9); const c = jour(l, 2); [c.rang, b.rang] = [b.rang, c.rang]; });
    const v = controlerLot(deuxFois, { premierJour: P });
    const c24 = v.constats.filter((x) => x.controle === 'C24');
    assert.ok(c24.length > 0 && c24.every((x) => x.sorte === 'a_confirmer' && x.cle !== null && !x.confirme));
    assert.ok(c24.some((x) => x.motif === 'même tension deux jours'));
    const confirme = controlerLot(deuxFois, { premierJour: P, confirmations: new Set(c24.map((x) => x.cle as string)) });
    assert.ok(confirme.constats.filter((x) => x.controle === 'C24').every((x) => x.confirme && !estBloquant(x)));
    // La répartition : sur 60 textes du jour, de 6 à 9 par tension ; 10 « S » sont relevés.
    const repartition = controlerLot(muter(lotInvente({ jours: 60 }), (l) => { jour(l, 3).tension = 'S'; jour(l, 11).tension = 'S'; }), { premierJour: P });
    assert.ok(repartition.constats.some((x) => x.controle === 'C24' && x.motif === 'répartition des tensions'));
  });

  test('C25 : six textes au plus par commission sur 28 textes du jour, les textes d’entrée comptés avec la première fenêtre', () => {
    // La commission numéro 1 compte cinq textes dans la première fenêtre (un d'entrée, quatre du jour).
    const id1 = lot.commissions[0]!.identifiant;
    const versUn = (rangs: readonly number[]) => muter(lot, (l) => {
      for (const r of rangs) { jour(l, r).commission = l.commissions[0].libelle; if (jour(l, r).auteur.type === 'commission') jour(l, r).auteur.libelle = l.commissions[0].libelle; }
    });
    // Huit : bloquant, quoi que Contenu confirme (D-074, point 3 : jamais de huitième texte).
    const huit = refuse(versUn([2, 3, 4]), 'C25');
    assert.ok(huit.constats.some((x) => x.controle === 'C25' && x.sorte === 'bloquant' && x.ou === `${id1}:fenetre:1`));
    // Sept, grâce au texte d'entrée (la deuxième fenêtre n'en compte que six) : le plafond joue, et seul un septième
    // texte désigné, sur une grande tension, peut passer (le bloc « C25, le septième texte » plus bas).
    const sept = controlerLot(versUn([2, 3]), { premierJour: P });
    assert.equal(sept.ok, false);
    const c25 = sept.constats.filter((x) => x.controle === 'C25');
    const lesSept = premiereFenetre(sept.lot!, lot.commissions[0]!.libelle);
    assert.equal(lesSept.length, 7);
    assert.ok(c25.length > 0 && c25.every((x) => x.sorte === 'a_confirmer' && !x.confirme && x.ou === endroitDuSeptieme(id1, lesSept)));
    assert.ok(c25.some((x) => x.texte === 'T01'), 'le texte d’entrée compte avec la première fenêtre');
  });

  test('C25 : les résolutions sans commission forment un groupe à part, sous le même plafond de six', () => {
    // Dans la première fenêtre, la commission numéro 1 compte déjà cinq textes (un d'entrée, quatre du jour) ; le
    // texte du jour de rang 2 la porte à six. Six résolutions sans commission (adoptées et rejetées à parts égales,
    // C21) s'y ajoutent : elles ne comptent avec aucune commission, et le lot passe.
    const sixResolutions = (l: any, rangs: readonly number[]) => {
      jour(l, 2).commission = l.commissions[0].libelle;
      for (const r of rangs) {
        const t = jour(l, r);
        t.vote.objet = 'resolution';
        t.vote.etape = 'aucune';
        t.commission = null;
      }
    };
    const six = controlerLot(muter(lot, (l) => sixResolutions(l, [3, 4, 5, 6, 7, 10])), { premierJour: P });
    assert.equal(six.ok, true, six.constats.map(ligneDuConstat).join(' / '));
    // Une septième résolution sans commission dans la même fenêtre : le groupe des résolutions dépasse le plafond,
    // et lui seul. Bloquant, bien que plusieurs de ces résolutions portent une grande tension : le septième texte de
    // D-074 (point 3) est « par commission », et ces résolutions n'en ont pas.
    const sept = refuse(muter(lot, (l) => sixResolutions(l, [3, 4, 5, 6, 7, 10, 11])), 'C25');
    assert.deepEqual(sept.constats.filter((x) => x.controle === 'C25').map((x) => x.ou), ['resolutions:fenetre:1']);
    // Une résolution qui a sa commission compte avec elle : la commission numéro 1 passe à sept (à confirmer, D-074).
    const avecCommission = controlerLot(muter(lot, (l) => {
      jour(l, 2).commission = l.commissions[0].libelle;
      const t = jour(l, 3);
      t.vote.objet = 'resolution';
      t.vote.etape = 'aucune';
      t.commission = l.commissions[0].libelle;
      if (t.auteur.type === 'commission') t.auteur.libelle = l.commissions[0].libelle;
    }), { premierJour: P });
    assert.equal(avecCommission.ok, false);
    const ous = new Set(avecCommission.constats.filter((x) => x.controle === 'C25').map((x) => x.ou));
    assert.deepEqual([...ous], [endroitDuSeptieme(lot.commissions[0]!.identifiant, premiereFenetre(avecCommission.lot!, lot.commissions[0]!.libelle))]);
    assert.ok(avecCommission.constats.some((x) => x.controle === 'C25' && x.texte === jour(avecCommission.lot, 3).id));
  });

  describe('C25, le septième texte de D-074 (point 3) : seulement sur une grande tension, désigné par Contenu, jamais un huitième', () => {
    // Une huitième commission, inventée, reçoit des textes du jour choisis par leur rang. Rangs et tensions du lot
    // inventé : 2 EM, 3 SR, 4 P, 5 T, 6 SO, 8 L, 10 EM, 11 SR, 12 P, 13 T, 30 SO, 32 L, 33 S (petites tensions sauf
    // 3, 6, 11, 30 et 33). Les rangs 2 à 13 tiennent dans les fenêtres 1 et 2 (rangs 1 à 28, puis 2 à 29) ; la
    // troisième (rangs 3 à 30) perd le rang 2. La fenêtre k va du rang k au rang k + 27.
    const HUIT = { libelle: 'commission inventée numéro 8', identifiant: 'PO000108' };
    const SIX_PETITS = [2, 4, 5, 8, 10, 12] as const;
    const SEPT = [...SIX_PETITS, 3] as const;
    const versHuit = (rangs: readonly number[]) => muter(lot, (l) => {
      l.commissions.push({ ...HUIT });
      for (const r of rangs) {
        const t = jour(l, r);
        t.commission = HUIT.libelle;
        if (t.auteur.type === 'commission') t.auteur.libelle = HUIT.libelle;
      }
    });
    const c25 = (v: Verdict) => v.constats.filter((x) => x.controle === 'C25');
    const ids = (rangs: readonly number[]): string[] => rangs.map((r) => jour(lot, r).id as string);
    const ouDe = (sept: readonly string[]) => endroitDuSeptieme(HUIT.identifiant, sept);
    /** La clé qui désigne le texte `id` parmi les sept textes `sept` (des identifiants) de la commission inventée. */
    const cleDe = (v: Verdict, id: string, sept: readonly string[]) => `C25:${id}:${(v.empreintes.get(id) ?? '').slice(0, 8)}:${ouDe(sept)}`;
    const avec = (cles: readonly string[]): OptionsControle => ({ premierJour: P, confirmations: new Set(cles) });
    const lignes = (v: Verdict) => v.constats.map(ligneDuConstat).join(' / ');

    test('fenêtre sous le plafond : rien ne change, et une clé du septième texte y est sans objet', () => {
      const six = versHuit(SIX_PETITS);
      const v = controlerLot(six, { premierJour: P });
      assert.equal(v.ok, true, lignes(v));
      assert.deepEqual(v.constats.map((x) => `${x.controle}:${x.sorte}`).sort(), ['C22:note', 'C4:note']);
      // Six textes sur une grande tension passent aussi, sans clé.
      assert.equal(controlerLot(versHuit([1, 3, 6, 7, 9, 11]), { premierJour: P }).ok, true);
      // Une clé posée alors que le plafond ne bloque rien : relevée « sans objet », sans effet sur le verdict.
      const inutile = controlerLot(six, avec([cleDe(v, jour(six, 12).id, ids(SEPT))]));
      assert.equal(inutile.ok, true);
      assert.ok(inutile.constats.some((x) => x.controle === 'C25' && x.sorte === 'note' && x.motif === 'confirmation sans objet'));
    });

    test('septième texte sur une grande tension : à confirmer, puis accepté avec la clé qui le désigne', () => {
      const sept = versHuit(SEPT);
      const t3 = jour(sept, 3).id;
      const v = controlerLot(sept, { premierJour: P });
      assert.equal(v.ok, false, 'sans désignation, le plafond bloque');
      assert.ok(!v.constats.some((x) => x.sorte === 'bloquant'), lignes(v));
      // Un seul texte possible : le rang 3, seul de la fenêtre sur une grande tension. Les fenêtres 1 et 2 comptent les
      // mêmes sept textes : une seule clé.
      assert.deepEqual(c25(v).map((x) => [x.texte, x.ou, x.sorte, x.motif, x.cle]),
        [[t3, ouDe(ids(SEPT)), 'a_confirmer', 'septième texte de la commission', cleDe(v, t3, ids(SEPT))]]);
      const accepte = controlerLot(sept, avec([cleDe(v, t3, ids(SEPT))]));
      assert.equal(accepte.ok, true, lignes(accepte));
      assert.ok(c25(accepte).every((x) => x.confirme && !estBloquant(x)));
      // Un texte modifié perd sa désignation (son empreinte change) : à désigner de nouveau, rien d'autre ne bloque.
      const change = muter(sept, (l) => { jour(l, 3).lignes[1] = 'Elle ne décrit toujours aucun vrai texte.'; });
      const vc = controlerLot(change, avec([cleDe(v, t3, ids(SEPT))]));
      assert.equal(vc.ok, false);
      assert.ok(!vc.constats.some((x) => x.sorte === 'bloquant'), lignes(vc));
      assert.ok(c25(vc).some((x) => x.texte === t3 && !x.confirme));
    });

    test('désigner un texte d’une petite tension est sans effet ; sept textes sans aucune grande tension : bloquant', () => {
      // Les mêmes sept textes, mais Contenu désigne le rang 12 (une petite tension) : la clé est sans objet, et le
      // texte du rang 3 reste à désigner.
      const sept = versHuit(SEPT);
      const v0 = controlerLot(sept, { premierJour: P });
      const v = controlerLot(sept, avec([cleDe(v0, jour(sept, 12).id, ids(SEPT))]));
      assert.equal(v.ok, false);
      assert.ok(v.constats.some((x) => x.controle === 'C25' && x.sorte === 'note' && x.motif === 'confirmation sans objet'));
      assert.ok(c25(v).some((x) => x.texte === jour(sept, 3).id && x.sorte === 'a_confirmer' && !x.confirme));
      // Sept textes, tous sur une petite tension (le rang 13 en septième) : bloquant, aucune clé n'est proposée.
      const petits = refuse(versHuit([...SIX_PETITS, 13]), 'C25');
      assert.deepEqual(c25(petits).map((x) => [x.ou, x.sorte, x.motif]), [[`${HUIT.identifiant}:fenetre:1`, 'bloquant', 'plafond par commission']]);
    });

    test('huitième texte : refusé, même avec tous les textes possibles désignés', () => {
      const huit = versHuit([...SEPT, 6]);
      const v0 = controlerLot(huit, { premierJour: P });
      // Les clés qu'auraient données les deux groupes de sept possibles (sans le rang 6, puis sans le rang 3).
      const v = refuse(huit, 'C25', avec([cleDe(v0, jour(huit, 3).id, ids(SEPT)), cleDe(v0, jour(huit, 6).id, ids([...SIX_PETITS, 6]))]));
      assert.ok(c25(v).some((x) => x.sorte === 'bloquant' && x.ou === `${HUIT.identifiant}:fenetre:1` && x.motif === 'plafond par commission'));
    });

    test('deux textes possibles dans la même fenêtre : un seul confirmé suffit, et l’autre n’est plus proposé', () => {
      // Les rangs 3 (SR) et 6 (SO), avec cinq petites tensions : deux textes possibles, dans les fenêtres 1 et 2.
      const RANGS = [2, 3, 4, 5, 6, 8, 10] as const;
      const deux = versHuit(RANGS);
      const [a, b] = [jour(deux, 3).id, jour(deux, 6).id];
      const v0 = controlerLot(deux, { premierJour: P });
      assert.deepEqual(c25(v0).map((x) => [x.texte, x.confirme]), [[a, false], [b, false]]);
      const v = controlerLot(deux, avec([cleDe(v0, a, ids(RANGS))]));
      assert.equal(v.ok, true, lignes(v));
      assert.deepEqual(c25(v).map((x) => [x.texte, x.confirme]), [[a, true]]);
    });

    test('un texte d’entrée, compté avec la première fenêtre, peut être désigné, puis accepté', () => {
      // Le texte d'entrée T01 (S) rejoint les six petites tensions : sept dans la première fenêtre seulement, puisque
      // les suivantes ne comptent pas les textes d'entrée.
      const avecEntree = muter(versHuit(SIX_PETITS), (l) => {
        const t = texte(l, 'T01');
        t.commission = HUIT.libelle;
        if (t.auteur.type === 'commission') t.auteur.libelle = HUIT.libelle;
      });
      const lesSept = ['T01', ...ids(SIX_PETITS)];
      const v0 = controlerLot(avecEntree, { premierJour: P });
      assert.ok(!v0.constats.some((x) => x.sorte === 'bloquant'), lignes(v0));
      assert.deepEqual(c25(v0).map((x) => [x.texte, x.ou, x.confirme]), [['T01', ouDe(lesSept), false]]);
      const v = controlerLot(avecEntree, avec([cleDe(v0, 'T01', lesSept)]));
      assert.equal(v.ok, true, lignes(v));
      assert.deepEqual(c25(v).map((x) => [x.texte, x.confirme]), [['T01', true]]);
    });

    test('le bord de la fenêtre : sept textes du rang 5 au rang 32 sont relevés ; le dernier au rang 33, ils passent sans clé', () => {
      // La fenêtre 5 (rangs 5 à 32) compte les sept, dont le rang 11 (SR). Avec le dernier au rang 33, aucune fenêtre ne
      // tient du rang 5 au rang 33 : chacune compte six textes de la commission au plus.
      const dedans = controlerLot(versHuit([5, 8, 10, 11, 12, 13, 32]), { premierJour: P });
      assert.equal(dedans.ok, false);
      assert.deepEqual(c25(dedans).map((x) => [x.texte, x.sorte, x.confirme]), [[jour(lot, 11).id, 'a_confirmer', false]]);
      const dehors = controlerLot(versHuit([5, 8, 10, 11, 12, 13, 33]), { premierJour: P });
      assert.equal(dehors.ok, true, lignes(dehors));
      assert.equal(c25(dehors).length, 0);
    });

    test('la clé couvre les sept : un autre septième, même texte désigné, et la désignation est redemandée', () => {
      const t3 = jour(lot, 3).id;
      const v0 = controlerLot(versHuit(SEPT), { premierJour: P });
      const cle = cleDe(v0, t3, ids(SEPT));
      assert.equal(controlerLot(versHuit(SEPT), avec([cle])).ok, true);
      // Le rang 13 (T) à la place du rang 12 (P) : le texte du rang 3 n'a pas changé, les sept si. L'ancienne clé est
      // sans objet, et le rang 3 est à désigner de nouveau, avec une autre clé.
      const AUTRES = [2, 3, 4, 5, 8, 10, 13] as const;
      const autre = versHuit(AUTRES);
      const v = controlerLot(autre, avec([cle]));
      assert.equal(v.ok, false);
      assert.equal(v.empreintes.get(t3), v0.empreintes.get(t3), 'le texte désigné est le même');
      assert.ok(v.constats.some((x) => x.controle === 'C25' && x.sorte === 'note' && x.motif === 'confirmation sans objet'));
      assert.deepEqual(c25(v).filter((x) => x.sorte === 'a_confirmer').map((x) => [x.texte, x.ou, x.confirme]), [[t3, ouDe(ids(AUTRES)), false]]);
      assert.equal(controlerLot(autre, avec([cleDe(v, t3, ids(AUTRES))])).ok, true);
      // Deux groupes de sept dans des fenêtres qui se recouvrent : SEPT dans les fenêtres 1 et 2 (une seule clé), puis,
      // sans le rang 2 et avec le rang 30 (SO), un autre groupe dans la fenêtre 3. Chacun demande sa désignation.
      const B = [3, 4, 5, 8, 10, 12, 30] as const;
      const grappe = versHuit([...SEPT, 30]);
      const vg = controlerLot(grappe, avec([cle]));
      assert.equal(vg.ok, false);
      assert.deepEqual(c25(vg).map((x) => [x.texte, x.ou, x.confirme]), [
        [t3, ouDe(ids(SEPT)), true],
        [t3, ouDe(ids(B)), false],
        [jour(lot, 30).id, ouDe(ids(B)), false],
      ]);
      assert.equal(controlerLot(grappe, avec([cle, cleDe(vg, t3, ids(B))])).ok, true);
    });

    test('un septième texte par groupe de sept : deux fenêtres à sept, éloignées, demandent chacune le leur', () => {
      // Une seconde grappe aux rangs 36, 37, 40, 42, 44, 45 (petites tensions) et 43 (SR), dans les fenêtres 18 à 36.
      const LOIN = [36, 37, 40, 42, 43, 44, 45] as const;
      const deux = versHuit([...SEPT, ...LOIN]);
      const [a, b] = [jour(deux, 3).id, jour(deux, 43).id];
      const v0 = controlerLot(deux, { premierJour: P });
      assert.deepEqual(c25(v0).map((x) => x.texte), [a, b]);
      const unSeul = controlerLot(deux, avec([cleDe(v0, a, ids(SEPT))]));
      assert.equal(unSeul.ok, false);
      assert.deepEqual(c25(unSeul).filter((x) => !x.confirme).map((x) => x.texte), [b]);
      assert.equal(controlerLot(deux, avec([cleDe(v0, a, ids(SEPT)), cleDe(v0, b, ids(LOIN))])).ok, true);
    });
  });

  describe('C26, le délai entre le vote et le service (D-197, point 1 ; D-196, point 8), compté depuis le jour où chaque texte est servi', () => {
    const DELAI = DELAI_DU_VOTE_AU_SERVICE;
    const c26 = (v: Verdict) => v.constats.filter((x) => x.controle === 'C26').map((x) => [x.texte, x.sorte, x.ou, x.motif]);
    const sansC26 = (l: FichierTextes, o: OptionsControle = { premierJour: P }) => assert.deepEqual(c26(controlerLot(l, o)), []);

    test('le délai : 14 jours, ou 7 si Contenu le mesure, jamais une autre valeur ; FORMAT.md dit la même', () => {
      assert.ok(DELAI === 14 || DELAI === 7, 'D-196, point 8 : 14 jours, 7 seulement après la mesure de Contenu, jamais moins');
      const format = readFileSync(join(RACINE_DU_JEU, 'textes', 'FORMAT.md'), 'utf8');
      assert.ok(format.includes(`au moins ${DELAI} jours`), 'FORMAT.md, partie 7 (C26), dit la valeur du délai : à changer avec la constante');
    });

    test('E11 : un texte du jour voté le jour où il s’ouvre, ou après, est refusé ; voté au délai pile, il passe', () => {
      for (const rang of [1, 41, 63]) {
        const service = jourDuService({ role: 'jour', rang }, P);
        const ouverture = ajouterJours(service, -1);
        // Le texte du jour de jeu d s'ouvre à 18h le jour d − 1 (textes.ts, `ouvertureDuTexte`).
        assert.equal(ouvertureDuTexte(service).getTime(), instantParis(ouverture, 18, 0).getTime());
        for (const vote of [ouverture, service, ajouterJours(service, 3)]) {
          assert.deepEqual(c26(controlerLot(muter(lot, (l) => voteLe(jour(l, rang), vote)), { premierJour: P })),
            [[jour(lot, rang).id, 'bloquant', 'vote.date', 'vote trop proche du service']], `rang ${rang}, vote du ${vote}`);
        }
        sansC26(muter(lot, (l) => voteLe(jour(l, rang), ajouterJours(service, -DELAI))));
      }
    });

    test('le jour de l’import connu, avec le premier jour, comme à l’import du serveur : un vote de ce jour ou d’après est refusé, même servi assez tard pour le délai', () => {
      const importe = ajouterJours(P, 5);
      const o = { premierJour: P, jourImport: importe };
      const R60 = jour(lot, 60).id;
      const APRES = [[R60, 'bloquant', 'vote.date', 'vote après l’import']];
      // Le rang 60 est servi le jour P + 60 : un vote du jour P + 40 passerait le délai, mais il n'a pas encore eu lieu
      // (une date mal tapée, « 2027-02-01 » pour « 2027-01-02 »).
      assert.deepEqual(c26(refuse(muter(lot, (l) => voteLe(jour(l, 60), ajouterJours(P, 40))), 'C26', o)), APRES);
      assert.deepEqual(c26(refuse(muter(lot, (l) => voteLe(jour(l, 60), importe)), 'C26', o)), APRES);
      sansC26(muter(lot, (l) => voteLe(jour(l, 60), ajouterJours(importe, -1))), o);
      sansC26(lot, o);
      // Sans premier jour, le même vote : un seul constat, celui de l'import.
      assert.deepEqual(c26(controlerLot(muter(lot, (l) => voteLe(jour(l, 60), importe)), { jourImport: importe })), APRES);
    });

    test('un texte du jour : voté au plus tard `DELAI` jours avant son jour de jeu ; un vote d’après le premier jour passe, s’il est servi assez tard', () => {
      const R10 = jour(lot, 10).id;
      const limite = ajouterJours(jourDuService({ role: 'jour', rang: 10 }, P), -DELAI);
      sansC26(muter(lot, (l) => voteLe(jour(l, 10), limite)));
      const v = refuse(muter(lot, (l) => voteLe(jour(l, 10), ajouterJours(limite, 1))), 'C26');
      assert.deepEqual(c26(v), [[R10, 'bloquant', 'vote.date', 'vote trop proche du service']]);
      // D-197, point 1 : un vote de 2027, postérieur au premier jour, passe (avant, C26 le refusait).
      const vote = ajouterJours(jourDuService({ role: 'jour', rang: 40 }, P), -DELAI);
      assert.ok(vote > P);
      assert.equal(controlerLot(muter(lot, (l) => voteLe(jour(l, 40), vote)), { premierJour: P }).ok, true);
    });

    test('un texte d’entrée ou de réserve, servi dès le premier jour : voté au plus tard `DELAI` jours avant le premier jour', () => {
      const limite = ajouterJours(P, -DELAI);
      const reserve = lot.textes.find((t) => t.role === 'reserve')?.id as string;
      for (const id of ['T01', reserve]) {
        sansC26(muter(lot, (l) => voteLe(texte(l, id), limite)));
        assert.deepEqual(c26(refuse(muter(lot, (l) => voteLe(texte(l, id), ajouterJours(limite, 1))), 'C26')), [[id, 'bloquant', 'vote.date', 'vote trop proche du service']]);
      }
    });

    test('sans premier jour, le jour de l’import sert de jour du service à tous les textes ; sans l’un ni l’autre, C26 ne tourne pas', () => {
      // Le vote le plus récent du lot inventé : 41 jours avant le premier jour (outils/lot-invente.ts).
      const dernier = lot.textes.map((t) => t.vote.date).sort().reverse()[0] as string;
      assert.equal(dernier, ajouterJours(P, -41));
      assert.equal(controlerLot(lot, { jourImport: ajouterJours(dernier, DELAI) }).ok, true);
      refuse(lot, 'C26', { jourImport: ajouterJours(dernier, DELAI - 1) });
      refuse(lot, 'C26', { jourImport: '2027-01-01' });
      refuse(lot, 'C26', { premierJour: '2027-01-01' });
      // Un texte du jour servi tard, voté après le premier jour : avec le premier jour, il passe ; sans, le jour de
      // l'import le juge, comme s'il pouvait être servi ce jour-là.
      const tard = muter(lot, (l) => voteLe(jour(l, 60), ajouterJours(P, 30)));
      sansC26(tard);
      refuse(tard, 'C26', { jourImport: ajouterJours(P, 30 + DELAI - 1) });
      sansC26(tard, { jourImport: ajouterJours(P, 30 + DELAI) });
      sansC26(tard, {});
    });
  });

  test('l’âge en mois : le dernier jour du mois s’il n’existe pas', () => {
    assert.equal(moisAvant('2027-08-31', 18), '2026-02-28');
    assert.equal(moisAvant('2028-08-31', 18), '2027-02-28');
    assert.equal(moisAvant('2027-02-15', 18), '2025-08-15');
    assert.equal(moisAvant('2027-02-25', 30), '2024-08-25');
    assert.equal(moisAvant('2026-08-31', 30), '2024-02-29');
    assert.equal(moisAvant('2027-08-31', 30), '2025-02-28');
  });

  describe('C27, l’âge des votes (D-074, point 2), compté depuis le jour où chaque texte est servi', () => {
    // Le lot inventé : 69 textes, donc 13 au plus de plus de 18 mois ; P = 2027-02-15 ; le texte du jour de rang k est
    // servi le jour P + k. Le rang 10 est servi le 25 février 2027 : 18 mois avant, le 25 août 2025 ; 30 mois avant, le
    // 25 août 2024. Comptées depuis le premier jour, ces bornes tomberaient le 15 août : les cas entre les deux le
    // distinguent.
    const c27 = (v: Verdict) => v.constats.filter((x) => x.controle === 'C27');
    const sortes = (v: Verdict) => c27(v).map((x) => [x.texte, x.sorte, x.motif]);
    /** Le verdict, toutes les clés C27 « à confirmer » posées par Contenu. */
    const toutConfirme = (l: FichierTextes, o: OptionsControle = { premierJour: P }): Verdict => {
      const cles = c27(controlerLot(l, avecEquivalences(o))).flatMap((x) => (x.cle === null ? [] : [x.cle]));
      return controlerLot(l, avecEquivalences({ ...o, confirmations: new Set(cles) }));
    };
    const R10 = jour(lot, 10).id;

    test('le jour du service : P + rang pour un texte du jour, la même fonction que le calendrier ; le premier jour pour l’entrée et la réserve', () => {
      assert.equal(jourDuService({ role: 'jour', rang: 10 }, P), '2027-02-25');
      assert.equal(jourDuService({ role: 'jour', rang: 10 }, P), jourDeJeuDuRang(P, 10));
      assert.equal(jourDuService({ role: 'entree', rang: 2 }, P), P);
      assert.equal(jourDuService({ role: 'reserve', rang: 3 }, P), P);
    });

    test('plus de 18 mois avant le service : relevé seul, à confirmer ; à 18 mois pile, rien ; la base est le jour du service', () => {
      assert.ok(!c27(controlerLot(muter(lot, (l) => voteLe(jour(l, 10), '2025-08-25')), { premierJour: P })).length);
      // Le 20 août 2025 : moins de 18 mois avant le premier jour, plus de 18 mois avant le jour du service.
      const vieux = muter(lot, (l) => voteLe(jour(l, 10), '2025-08-20'));
      assert.deepEqual(sortes(aConfirmer(vieux, 'C27')), [[R10, 'a_confirmer', 'vote de plus de 18 mois']]);
      assert.equal(toutConfirme(vieux).ok, true);
      // Un texte d'entrée n'a pas de jour : sa base est le premier jour.
      assert.ok(!c27(controlerLot(muter(lot, (l) => voteLe(texte(l, 'T01'), '2025-08-15')), { premierJour: P })).length);
      aConfirmer(muter(lot, (l) => voteLe(texte(l, 'T01'), '2025-08-14')), 'C27');
    });

    test('plus de 30 mois avant le service : relevé à part, à confirmer, avec sa propre clé ; à 30 mois pile, le relevé de 18 mois seul', () => {
      // Arbitrage de l'équipe du 22 décembre 2026 : D-074 dit « environ » ; au-delà de 30 mois, Contenu confirme.
      const pile = muter(lot, (l) => voteLe(jour(l, 10), '2024-08-25'));
      assert.deepEqual(sortes(aConfirmer(pile, 'C27')), [[R10, 'a_confirmer', 'vote de plus de 18 mois']]);
      assert.equal(toutConfirme(pile).ok, true);
      // Le 20 août 2024 : moins de 30 mois avant le premier jour, plus de 30 mois avant le jour du service.
      const trop = muter(lot, (l) => voteLe(jour(l, 10), '2024-08-20'));
      const v = aConfirmer(trop, 'C27');
      assert.deepEqual(c27(v).map((x) => [x.texte, x.sorte, x.ou, x.motif]), [[R10, 'a_confirmer', 'vote.date:30-mois', 'vote de plus de 30 mois']]);
      const e8 = (v.empreintes.get(R10) ?? '').slice(0, 8);
      assert.deepEqual(c27(v).map((x) => x.cle), [`C27:${R10}:${e8}:vote.date:30-mois`]);
      assert.equal(controlerLot(trop, { premierJour: P, confirmations: new Set([`C27:${R10}:${e8}:vote.date:30-mois`]) }).ok, true);
      // La clé d'un vote de plus de 18 mois, sur le même texte, ne couvre pas le relevé de 30 mois.
      assert.equal(controlerLot(trop, { premierJour: P, confirmations: new Set([`C27:${R10}:${e8}:vote.date`]) }).ok, false);
    });

    test('un vote d’avant l’Assemblée actuelle (première séance le 18 juillet 2024) : refusé, même sans premier jour ; le 18 juillet passe', () => {
      assert.equal(DEBUT_DE_L_ASSEMBLEE_ACTUELLE, '2024-07-18');
      // Premier jour le 22 décembre 2026 : 30 mois avant, le 22 juin 2024, avant l'Assemblée actuelle ; seule cette borne
      // refuse le 17 juillet 2024.
      const PA = '2026-12-22';
      const lotA = lotInvente({ premierJour: PA });
      const avant = muter(lotA, (l) => voteLe(texte(l, 'T01'), '2024-07-17'));
      assert.deepEqual(sortes(refuse(avant, 'C27', { premierJour: PA })),
        [['T01', 'bloquant', 'vote avant l’Assemblée actuelle'], ['T01', 'a_confirmer', 'vote de plus de 18 mois']]);
      assert.equal(toutConfirme(avant, { premierJour: PA }).ok, false);
      assert.deepEqual(sortes(refuse(avant, 'C27', {})), [['T01', 'bloquant', 'vote avant l’Assemblée actuelle']]);
      refuse(avant, 'C27', { jourImport: '2026-12-20' });
      const premiere = muter(lotA, (l) => voteLe(texte(l, 'T01'), '2024-07-18'));
      aConfirmer(premiere, 'C27', { premierJour: PA });
      assert.equal(toutConfirme(premiere, { premierJour: PA }).ok, true);
      assert.equal(controlerLot(premiere, {}).ok, true);
    });

    test('au plus un cinquième du lot voté plus de 18 mois avant son service : 13 sur 69 passent, 14 sont refusés même confirmés', () => {
      assert.equal(lot.textes.length, 69);
      const anciens = (n: number) => muter(lot, (l) => { for (let k = 1; k <= n; k++) voteLe(jour(l, k), '2025-06-01'); });
      const treize = anciens(13);
      assert.equal(c27(controlerLot(treize, { premierJour: P })).filter((x) => x.sorte === 'a_confirmer').length, 13);
      assert.equal(toutConfirme(treize).ok, true);
      const v = toutConfirme(anciens(14));
      assert.equal(v.ok, false);
      assert.deepEqual(c27(v).filter((x) => x.sorte === 'bloquant').map((x) => [x.texte, x.ou, x.motif]),
        [[null, 'plus-de-18-mois:14:plafond:13', 'trop de votes de plus de 18 mois']]);
    });

    test('un vote de plus de 30 mois compte dans le cinquième', () => {
      // Treize anciens, et le rang 14 voté le 1er août 2024 (plus de 30 mois avant son service, après l'Assemblée actuelle) :
      // c'est le quatorzième, refusé même confirmé.
      const l14 = muter(lot, (l) => {
        for (let k = 1; k <= 13; k++) voteLe(jour(l, k), '2025-06-01');
        voteLe(jour(l, 14), '2024-08-01');
      });
      const v = toutConfirme(l14);
      assert.equal(v.ok, false);
      assert.deepEqual(c27(v).filter((x) => x.sorte === 'bloquant').map((x) => x.ou), ['plus-de-18-mois:14:plafond:13']);
    });

    test('le cinquième se compte aussi depuis le jour du service', () => {
      // Treize anciens, et le rang 40 voté 18 mois pile avant le premier jour (15 août 2025) : depuis le premier jour, il
      // ne compterait pas ; servi le 27 mars 2027, il a plus de 18 mois, et c'est le quatorzième.
      const l14 = muter(lot, (l) => {
        for (let k = 1; k <= 13; k++) voteLe(jour(l, k), '2025-06-01');
        voteLe(jour(l, 40), moisAvant(P, 18));
      });
      const v = toutConfirme(l14);
      assert.equal(v.ok, false);
      assert.deepEqual(c27(v).filter((x) => x.sorte === 'bloquant').map((x) => x.ou), ['plus-de-18-mois:14:plafond:13']);
    });

    // L'Assemblée précédente (D-197, point 2, décision du porteur du 1er janvier 2027 ; modifie D-074, point 2).
    test('un vote de l’Assemblée précédente, marqué par `scrutin.legislature` = 16 : admis, à confirmer un par un, avec ou sans premier jour, sans relevé de 18 ou 30 mois', () => {
      const precedente = muter(lot, (l) => versLaPrecedente(l, jour(l, 10), '2023-03-14'));
      assert.equal(deLAssembleePrecedente(jour(precedente, 10)), true);
      assert.equal(deLAssembleePrecedente(jour(lot, 10)), false);
      const v = aConfirmer(precedente, 'C27');
      assert.deepEqual(c27(v).map((x) => [x.texte, x.sorte, x.ou, x.motif]),
        [[R10, 'a_confirmer', 'vote.date:assemblee-precedente', 'vote de l’Assemblée précédente']]);
      const e8 = (v.empreintes.get(R10) ?? '').slice(0, 8);
      assert.deepEqual(c27(v).map((x) => x.cle), [`C27:${R10}:${e8}:vote.date:assemblee-precedente`]);
      assert.equal(toutConfirme(precedente).ok, true);
      // La marque ne dépend d'aucun jour du calendrier : le relevé tourne aussi sans premier jour (le contrôle du code).
      aConfirmer(precedente, 'C27', {});
      assert.equal(toutConfirme(precedente, {}).ok, true);
      // La confirmation d'un vote de plus de 30 mois, sur le même texte, ne la couvre pas.
      assert.equal(controlerLot(precedente, { premierJour: P, confirmations: new Set([`C27:${R10}:${e8}:vote.date:30-mois`]) }).ok, false);
      // Le même vote, sans la marque : refusé, comme avant D-197.
      assert.deepEqual(sortes(refuse(muter(lot, (l) => voteLe(jour(l, 10), '2023-03-14')), 'C27', {})),
        [[R10, 'bloquant', 'vote avant l’Assemblée actuelle']]);
    });

    test('les bornes de l’Assemblée précédente : du 28 juin 2022 au 9 juin 2024 ; avant, refusé, marqué ou non ; marqué et voté après, refusé', () => {
      assert.deepEqual({ ...ASSEMBLEE_PRECEDENTE }, { legislature: 16, premiereSeance: '2022-06-28', fin: '2024-06-09' });
      const marque = (date: string) => muter(lot, (l) => versLaPrecedente(l, jour(l, 10), date));
      for (const date of ['2022-06-28', '2024-06-09']) assert.equal(toutConfirme(marque(date)).ok, true, date);
      for (const l of [marque('2022-06-27'), muter(lot, (x) => voteLe(jour(x, 10), '2022-06-27'))]) {
        assert.deepEqual(sortes(refuse(l, 'C27', {})), [[R10, 'bloquant', 'vote avant l’Assemblée précédente']]);
        assert.equal(toutConfirme(l).ok, false);
      }
      for (const date of ['2024-06-10', '2024-07-18', '2025-03-04']) {
        assert.deepEqual(c27(refuse(marque(date), 'C27', {})).map((x) => [x.texte, x.sorte, x.ou, x.motif]),
          [[R10, 'bloquant', 'scrutin.legislature', 'législature du scrutin']], date);
      }
      // Entre les deux Assemblées, aucune ne siégeait : sans la marque, la borne de l'Assemblée actuelle refuse.
      assert.deepEqual(sortes(refuse(muter(lot, (l) => voteLe(jour(l, 10), '2024-06-20')), 'C27', {})),
        [[R10, 'bloquant', 'vote avant l’Assemblée actuelle']]);
    });

    test('`scrutin.legislature` : 16, 17 ou 99, la législature inventée, qui ne part jamais en ligne (C31)', async () => {
      // Un autre numéro, avec son lien et ses groupes du même numéro : refusé, avec ou sans premier jour.
      for (const n of [0, 15, 18]) {
        const autre = muter(lot, (l) => {
          const t = jour(l, 10);
          t.scrutin.legislature = n;
          t.lienScrutin = `https://www.assemblee-nationale.fr/dyn/${n}/scrutins/${t.scrutin.numero}`;
          for (const r of t.raisons) {
            if (r.depute.groupe === null || l.groupes.some((g: any) => g.legislature === n && g.libelle === r.depute.groupe)) continue;
            l.groupes.push({ libelle: r.depute.groupe, chambre: 'assemblee', legislature: n, identifiant: `PO${n}${String(l.groupes.length).padStart(4, '0')}` });
          }
        });
        for (const o of [{}, { premierJour: P }]) {
          assert.deepEqual(c27(refuse(autre, 'C27', o)).map((x) => [x.texte, x.sorte, x.ou, x.motif]),
            [[R10, 'bloquant', 'scrutin.legislature', 'législature du scrutin']], `législature ${n}`);
        }
      }
      // 17 : l'Assemblée actuelle ; 99 : le lot inventé.
      const dixSept = muter(lot, (l) => {
        const t = jour(l, 10);
        t.scrutin.legislature = 17;
        t.lienScrutin = `https://www.assemblee-nationale.fr/dyn/17/scrutins/${t.scrutin.numero}`;
        for (const r of t.raisons) {
          if (r.depute.groupe === null || l.groupes.some((g: any) => g.legislature === 17 && g.libelle === r.depute.groupe)) continue;
          l.groupes.push({ libelle: r.depute.groupe, chambre: 'assemblee', legislature: 17, identifiant: `PO17${String(l.groupes.length).padStart(4, '0')}` });
        }
      });
      assert.deepEqual(c27(controlerLot(dixSept, { premierJour: P })), []);
      assert.equal(controlerLot(lot, { premierJour: P }).ok, true);
      // En ligne, le lot inventé est refusé avant toute demande à la base ; hors ligne, il va jusqu'à la base.
      const baseAtteinte = new Proxy({}, { get: () => { throw new Error('base atteinte'); } }) as never;
      const entree = (enLigne: boolean) => ({
        octets: Buffer.from(JSON.stringify(lot)), confirmations: new Set<string>(), premierJour: P, maintenant: instantParis(ajouterJours(P, -1), 10, 0), enLigne,
      });
      const r = await importerLot(baseAtteinte, entree(true));
      assert.deepEqual(r.issue === 'refuse' ? [r.controle, r.motif] : r.issue, ['C31', 'législature inventée']);
      await assert.rejects(importerLot(baseAtteinte, entree(false)), /base atteinte/);
    });

    test('le cinquième des votes de plus de 18 mois se compte sur les textes de l’Assemblée actuelle seuls', () => {
      // 69 textes, dont 10 de l'Assemblée précédente (tous les quatre jours, sous la cible d'un sur trois) : 59 de
      // l'Assemblée actuelle, donc 11 au plus de plus de 18 mois. Les 10 ne comptent pas parmi ces votes.
      const avec = (anciens: number) => muter(lot, (l) => {
        for (let k = 1; k <= anciens; k++) voteLe(jour(l, k), '2025-06-01');
        for (let i = 0; i < 10; i++) versLaPrecedente(l, jour(l, 20 + 4 * i), '2023-03-14');
      });
      const onze = toutConfirme(avec(11));
      assert.equal(onze.ok, true, onze.constats.filter(estBloquant).map(ligneDuConstat).join(' / '));
      const v = toutConfirme(avec(12));
      assert.equal(v.ok, false);
      assert.deepEqual(c27(v).filter((x) => x.sorte === 'bloquant').map((x) => x.ou), ['plus-de-18-mois:12:plafond:11']);
    });

    test('au plus un texte sur trois sur quatre semaines de textes du jour (cible souple de Game design) : une note, jamais un blocage', () => {
      const marquer = (base: FichierTextes, ks: readonly number[], ids: readonly string[] = []) => muter(base, (l) => {
        for (const k of ks) versLaPrecedente(l, jour(l, k), '2023-03-14');
        for (const id of ids) versLaPrecedente(l, texte(l, id), '2023-03-14');
      });
      const notes = (v: Verdict) => c27(v).filter((x) => x.sorte === 'note').map((x) => [x.ou, x.motif]);
      const MOTIF = 'plus d’un texte sur trois de l’Assemblée précédente';
      assert.deepEqual(notes(toutConfirme(marquer(lot, rangs(1, 9)))), []);
      const dix = toutConfirme(marquer(lot, rangs(1, 10)));
      assert.equal(dix.ok, true, dix.constats.filter(estBloquant).map(ligneDuConstat).join(' / '));
      assert.deepEqual(notes(dix), [['precedente:rang:1:textes:10:sur:28', MOTIF]]);
      // Deux suites de fenêtres en dépassement, séparées : deux notes, chacune avec son plus grand nombre.
      assert.deepEqual(notes(toutConfirme(marquer(lot, [...rangs(1, 10), ...rangs(41, 51)]))),
        [['precedente:rang:1:textes:10:sur:28', MOTIF], ['precedente:rang:23:textes:11:sur:28', MOTIF]]);
      // Les textes d'entrée et de réserve n'y comptent pas : seuls les soirs comptent.
      const reserves = lot.textes.filter((t) => t.role === 'reserve').map((t) => t.id);
      assert.deepEqual(notes(toutConfirme(marquer(lot, rangs(1, 9), ['T01', 'T02', 'T03', ...reserves]))), []);
      // Un lot plus court que quatre semaines : le lot entier, avec le même seuil de 9 ; un lot de 2 textes du jour dont
      // 1 marqué ne sonne pas.
      const court = lotInvente({ jours: 12 });
      assert.deepEqual(notes(controlerLot(marquer(court, rangs(1, 9)), avecEquivalences({ premierJour: P }))), []);
      assert.deepEqual(notes(controlerLot(marquer(court, rangs(1, 10)), avecEquivalences({ premierJour: P }))), [['precedente:rang:1:textes:10:sur:12', MOTIF]]);
      assert.deepEqual(notes(controlerLot(marquer(lotInvente({ jours: 2 }), [1]), avecEquivalences({ premierJour: P }))), []);
    });

    test('C22 compte une raison d’un texte de l’Assemblée précédente pour le groupe équivalent (D-197, point 2) ; un groupe sans équivalent est refusé', () => {
      const dix = muter(lot, (l) => { for (let i = 0; i < 10; i++) versLaPrecedente(l, jour(l, 20 + 4 * i), '2023-03-14'); });
      const v = toutConfirme(dix);
      assert.equal(v.ok, true, v.constats.filter(estBloquant).map(ligneDuConstat).join(' / '));
      assert.deepEqual(v.constats.filter((x) => x.controle === 'C22' && x.motif === 'autre législature'), []);
      assert.deepEqual(v.constats.filter((x) => x.controle === 'C22' && x.motif === 'groupes pris dans le fichier').map((x) => x.ou), ['legislature:99']);
      // Les 40 raisons comptent : toutes vers un seul groupe, l'égalité casse.
      const [premier] = EQUIVALENCES_INVENTEES;
      const tordue = EQUIVALENCES_INVENTEES.map((e) => ({ ...e, actuelle: premier?.actuelle as string }));
      const cles = c27(controlerLot(dix, avecEquivalences({ premierJour: P }))).flatMap((x) => (x.cle === null ? [] : [x.cle]));
      const w = controlerLot(dix, { premierJour: P, confirmations: new Set(cles), equivalencesDesGroupes: tordue });
      assert.ok(w.constats.some((x) => x.controle === 'C22' && x.sorte === 'bloquant' && x.motif === 'égalité des groupes'), w.constats.map(ligneDuConstat).join(' / '));
      // Sans équivalent (la table du code est vide tant que Contenu ne l'a pas remplie) : chaque raison de groupe est
      // refusée, réserve comprise.
      const reserve = lot.textes.find((t) => t.role === 'reserve')?.id as string;
      const un = muter(lot, (l) => { versLaPrecedente(l, jour(l, 20), '2023-03-14'); versLaPrecedente(l, texte(l, reserve), '2023-03-14'); });
      const x = controlerLot(un, { premierJour: P, equivalencesDesGroupes: [] });
      assert.deepEqual(x.constats.filter((k) => k.controle === 'C22' && k.sorte === 'bloquant').map((k) => [k.texte, k.ou, k.motif]),
        [jour(lot, 20).id, reserve].flatMap((id) => [0, 1, 2, 3].map((i) => [id, `raisons[${i}].depute.groupe`, 'groupe sans équivalent'])));
    });

    test('la table d’équivalence du code : des identifiants d’organe, un seul équivalent par organe de 2022-2024, aucun équivalent de 2022-2024', () => {
      assert.ok(EQUIVALENCES_DES_GROUPES.length > 0, 'remplie par Contenu le 1er janvier 2027');
      const precedentes = new Set<string>();
      for (const e of EQUIVALENCES_DES_GROUPES) {
        assert.match(e.precedente, /^PO[0-9]{1,10}$/);
        assert.match(e.actuelle, /^PO[0-9]{1,10}$/);
        assert.ok(!precedentes.has(e.precedente), `${e.precedente} a deux équivalents`);
        precedentes.add(e.precedente);
      }
      // Aucun `actuelle` n'est un `precedente` : un équivalent est un groupe d'aujourd'hui, jamais un organe de 2022-2024.
      for (const e of EQUIVALENCES_DES_GROUPES) assert.ok(!precedentes.has(e.actuelle), `${e.actuelle} est à la fois de 2022-2024 et d'aujourd'hui`);
    });

    test('C22 : un équivalent qui n’est pas un groupe de l’Assemblée du lot est refusé une fois, « équivalent inconnu », hors du compte', () => {
      const dix = muter(lot, (l) => { for (let i = 0; i < 10; i++) versLaPrecedente(l, jour(l, 20 + 4 * i), '2023-03-14'); });
      const cles = c27(controlerLot(dix, avecEquivalences({ premierJour: P }))).flatMap((x) => (x.cle === null ? [] : [x.cle]));
      const avec = (table: typeof EQUIVALENCES_INVENTEES, o: OptionsControle = {}) =>
        controlerLot(dix, { premierJour: P, confirmations: new Set(cles), equivalencesDesGroupes: table, ...o }).constats.filter((x) => x.controle === 'C22' && x.sorte === 'bloquant').map((x) => [x.texte, x.ou, x.motif]);
      const [premier, second] = EQUIVALENCES_INVENTEES as [typeof EQUIVALENCES_INVENTEES[0], typeof EQUIVALENCES_INVENTEES[0]];
      assert.deepEqual(avec(EQUIVALENCES_INVENTEES), []);
      // Une faute de frappe, ou un organe de 2022-2024 pris pour un groupe d'aujourd'hui : un seul constat chacun, même
      // pour plusieurs raisons et plusieurs lignes de la table, et aucune « égalité des groupes » sur lui.
      const faute = EQUIVALENCES_INVENTEES.map((e) => (e === premier || e === second ? { ...e, actuelle: 'PO424242' } : e));
      assert.deepEqual(avec(faute), [[null, 'equivalent:PO424242', 'équivalent inconnu']]);
      const ancienne = EQUIVALENCES_INVENTEES.map((e) => (e === premier ? { ...e, actuelle: second.precedente } : e));
      assert.deepEqual(avec(ancienne), [[null, `equivalent:${second.precedente}`, 'équivalent inconnu']]);
      // Avec la copie de l'open data, les groupes connus sont ceux de la copie : un groupe de la copie absent du fichier
      // est un équivalent connu ; un équivalent absent de la copie est inconnu, même s'il est une ligne du fichier.
      const copie = { groupes: dix.groupes.filter((g) => g.legislature !== 16).map((g) => ({ ...g })) };
      assert.deepEqual(avec(EQUIVALENCES_INVENTEES, { organes: copie }), []);
      const sansLui = { groupes: copie.groupes.filter((g) => g.identifiant !== premier.actuelle) };
      assert.ok(avec(EQUIVALENCES_INVENTEES, { organes: sansLui }).some((x) => x[1] === `equivalent:${premier.actuelle}` && x[2] === 'équivalent inconnu'));
    });

    test('C15 : le groupe d’une raison est de la législature du scrutin ; un libellé, une ligne par législature ; l’auteur, de toute législature', () => {
      // Un texte de l'Assemblée précédente dont les groupes ne sont listés que pour la législature du lot : refusé.
      const sansSesGroupes = muter(lot, (l) => {
        const t = jour(l, 10);
        t.scrutin.legislature = 16;
        t.lienScrutin = `https://www.assemblee-nationale.fr/dyn/16/scrutins/${t.scrutin.numero}`;
        voteLe(t, '2023-03-14');
      });
      const v = refuse(sansSesGroupes, 'C15', {});
      assert.deepEqual(v.constats.filter((x) => x.controle === 'C15').map((x) => [x.texte, x.ou, x.motif]),
        [0, 1, 2, 3].map((i) => [R10, `raisons[${i}].depute.groupe`, 'législature du groupe']));
      // Le même libellé deux fois dans une même législature : refusé ; dans deux législatures, permis (versLaPrecedente).
      const double = muter(lot, (l) => { l.groupes.push({ ...l.groupes[0], identifiant: 'PO009999' }); });
      assert.ok(refuse(double, 'C15').constats.some((x) => x.controle === 'C15' && x.motif === 'libellé en double'));
      assert.equal(toutConfirme(muter(lot, (l) => versLaPrecedente(l, jour(l, 10), '2023-03-14'))).ok, true);
      // Une ligne de la législature 16 qu'aucune raison d'un texte de cette législature et aucun auteur n'emploient :
      // inutilisée.
      const ancien = lot.groupes[0]?.libelle as string;
      const inutile = muter(lot, (l) => {
        for (const t of l.textes) if (t.auteur.type === 'depute' && t.auteur.groupe === ancien) t.auteur.groupe = l.groupes[1].libelle;
        l.groupes.push({ ...l.groupes[0], legislature: 16, identifiant: 'PO16009999' });
      });
      assert.ok(refuse(inutile, 'C15').constats.some((x) => x.controle === 'C15' && x.ou === `groupes[${lot.groupes.length}]` && x.motif === 'groupe inutilisé'));
      // Un auteur dont le libellé existe dans les deux législatures : le libellé seul ne dit pas laquelle, toutes ses
      // lignes de la chambre servent (un dépôt de 2023, voté en 2025, dont Contenu ajoute la ligne de 2022-2024).
      const homonyme = muter(lot, (l) => {
        const t = texte(l, 'T05');
        assert.equal(t.auteur.type, 'depute');
        const g = l.groupes.find((x: any) => x.libelle === t.auteur.groupe);
        l.groupes.push({ ...g, legislature: 16, identifiant: `PO16${g.identifiant.slice(2)}` });
      });
      assert.equal(controlerLot(homonyme, { premierJour: P }).ok, true, controlerLot(homonyme, { premierJour: P }).constats.filter(estBloquant).map(ligneDuConstat).join(' / '));
      // L'auteur : un député qui a déposé, dans l'Assemblée précédente, un texte voté dans l'actuelle ; son groupe est celui
      // du dépôt, d'une autre législature que le scrutin.
      const navette = muter(lot, (l) => {
        const t = texte(l, 'T05');
        assert.equal(t.auteur.type, 'depute');
        l.groupes.push({ libelle: 'Groupe inventé des Ifs', chambre: 'assemblee', legislature: 16, identifiant: 'PO001699' });
        t.auteur.groupe = 'Groupe inventé des Ifs';
      });
      assert.equal(controlerLot(navette, { premierJour: P }).ok, true);
    });
  });

  test('C28 : un texte de réserve en défaut ; C29 : un texte d’entrée servi aussi le jour', () => {
    const v = refuse(muter(lot, (l) => { l.textes.find((t: any) => t.role === 'reserve').titre = 'Lampadaires : la suite'; }), 'C28');
    assert.ok(controles(v).has('C6'));
    refuse(muter(lot, (l) => { jour(l, 5).titre = texte(l, 'T01').titre; }), 'C29');
  });

  test('un lot d’exemple ne passe que les contrôles d’un texte', () => {
    const exemple = muter(lotInvente({ jours: 3 }), (l) => { l.lot.exemple = true; l.lot.etat = 'provisoire'; });
    assert.equal(controlerLot(exemple, { premierJour: P }).ok, true);
  });
});

describe('les confirmations et la copie de l’open data', () => {
  test('le fichier des confirmations : liste fermée de clés ; une clé sans objet est notée', () => {
    assert.deepEqual(lireConfirmations(null), new Set());
    const ok = lireConfirmations(Buffer.from(JSON.stringify({ format: 'elenchos-confirmations/1', confirmations: ['C17:T05:0123abcd:raisons[0].texte'] })));
    assert.deepEqual(ok, new Set(['C17:T05:0123abcd:raisons[0].texte']));
    for (const mauvais of ['{', JSON.stringify({ format: 'autre', confirmations: [] }), JSON.stringify({ format: 'elenchos-confirmations/1', confirmations: ['libre texte'] }),
      JSON.stringify({ format: 'elenchos-confirmations/1', confirmations: [], motif: 'x' })]) {
      assert.equal(lireConfirmations(Buffer.from(mauvais)), null, mauvais);
    }
    const v = controlerLot(lotInvente(), { premierJour: P, confirmations: ok ?? new Set() });
    assert.equal(v.ok, true);
    assert.ok(v.constats.some((x) => x.controle === 'C17' && x.sorte === 'note' && x.motif === 'confirmation sans objet'));
  });

  test('un texte modifié perd ses confirmations : la clé porte son empreinte', () => {
    const lot = muter(lotInvente(), (l) => { texte(l, 'T05').raisons[0].texte = 'La sécurité des passants compte.'; });
    const cle = controlerLot(lot, { premierJour: P }).constats.find((x) => x.controle === 'C17')?.cle as string;
    assert.match(cle, /^C17:T05:[0-9a-f]{8}:raisons\[0\]\.texte$/);
    const change = muter(lot, (l) => { texte(l, 'T05').lignes[0] = 'Une ligne réécrite pour l’essai.'.replace('’', "'"); });
    assert.equal(controlerLot(change, { premierJour: P, confirmations: new Set([cle]) }).ok, false);
  });

  test('la copie réduite de l’open data se lit, ou rend null', () => {
    assert.deepEqual(lireOrganes(Buffer.from(JSON.stringify({ format: 'elenchos-organes/1', groupes: [{ identifiant: 'PO1', libelle: 'Groupe', chambre: 'senat', legislature: null }] }))),
      { groupes: [{ identifiant: 'PO1', libelle: 'Groupe', chambre: 'senat', legislature: null }] });
    assert.equal(lireOrganes(Buffer.from('{}')), null);
  });
});

describe('ce que les contrôles écrivent : jamais une valeur du fichier', () => {
  test('les constats, les lignes et l’outil ne portent ni titre, ni ligne, ni raison, ni nom, ni groupe, ni vote', () => {
    const TRACE = 'Zorglub';
    const lot = muter(lotInvente(), (l) => {
      const t = texte(l, 'T05');
      t.titre = `${TRACE} : un titre fautif`;
      t.lignes[0] = `${TRACE} ${'x'.repeat(95)}`;
      t.raisons[0].texte = `${TRACE} et la sécurité`;
      t.raisons[1].depute.nom = `${TRACE} Hédé`;
      t.raisons[1].depute.groupe = `${TRACE} groupe`;
      t.commission = `${TRACE} commission`;
      t.vote.etape = TRACE;
      texte(l, 'T06').titre = `Robots ${TRACE} venus de Chine`;
    });
    const v = controlerLot(lot, { premierJour: P });
    assert.equal(v.ok, false);
    assert.ok(!JSON.stringify(v.constats).includes(TRACE));
    assert.ok(!v.constats.map(ligneDuConstat).join('\n').includes(TRACE));
    const dossier = mkdtempSync(join(tmpdir(), 'backend-textes-'));
    try {
      const f = join(dossier, 'lot.json');
      writeFileSync(f, JSON.stringify(lot));
      for (const comptes of [false, true]) {
        const r = controlerLesTextes({ fichiers: [f], premierJour: P, comptes, maintenant: instantParis(ajouterJours(P, -1), 12, 0) });
        const tout = [...r.lignes, ...r.problemes].join('\n');
        assert.ok(!tout.includes(TRACE));
        assert.ok(r.problemes.length > 0, 'un lot final en défaut fait échouer');
        if (comptes) assert.ok(!/T0[0-9]/.test(tout), 'en comptes seulement, aucun identifiant de texte');
      }
      // Un lot provisoire est décrit, sans faire échouer le contrôle du code.
      writeFileSync(f, JSON.stringify(muter(lot, (l) => { l.lot.etat = 'provisoire'; })));
      assert.deepEqual(controlerLesTextes({ fichiers: [f], comptes: true }).problemes, []);
    } finally {
      rmSync(dossier, { recursive: true, force: true });
    }
  });

  test('les comptes d’un verdict, par contrôle et par sorte', () => {
    const v = controlerLot(muter(lotInvente(), (l) => { texte(l, 'T05').titre = 'Robots : la suite'; }), { premierJour: P });
    const { parControle } = comptesDuVerdict(v);
    assert.equal(parControle.get('C6')?.bloquants, 1);
    assert.equal(CONTROLES.length, 32);
  });

  test('l’outil contrôle l’exemple (le vrai lot n’est jamais lu par un test)', () => {
    const r = controlerLesTextes({ fichiers: [LOT_LOCAL], comptes: true });
    assert.ok(r.lignes[0]?.startsWith('Textes, textes/exemple.json (exemple) : 2 textes, OK.'));
  });
});

describe('le calendrier (FORMAT.md, partie 3 ; CONTRAT.md, partie 3)', () => {
  test('le texte de rang k est celui du jour de jeu P + k : il s’ouvre la veille à 18h, se ferme à 18h, se révèle le lendemain', () => {
    assert.equal(jourDeJeuDuRang(P, 1), '2027-02-16');
    assert.equal(rangDuJourDeJeu(P, '2027-02-16'), 1);
    assert.equal(ouvertureDuTexte('2027-02-16').toISOString(), '2027-02-15T17:00:00.000Z');
    assert.equal(fermetureDuTexte('2027-02-16').toISOString(), '2027-02-16T17:00:00.000Z');
    assert.equal(revelationDuTexte('2027-02-16').toISOString(), '2027-02-17T17:00:00.000Z');
  });

  test('17:59:59 contre 18:00:00, heure de Paris', () => {
    const veille = instantParis(P, 17, 59);
    assert.equal(texteOuvert('2027-02-16', new Date(veille.getTime() + 59_000)), false);
    assert.equal(texteOuvert('2027-02-16', instantParis(P, 18, 0)), true);
    assert.equal(jourARepondre(new Date(veille.getTime() + 59_000)), P);
    assert.equal(jourARepondre(instantParis(P, 18, 0)), '2027-02-16');
    assert.equal(jourADeviner(instantParis(P, 18, 0)), P);
  });

  test('aux deux changements d’heure : un jour de jeu de 25 heures (25 octobre 2026), de 23 heures (28 mars 2027)', () => {
    // Passage à l'heure d'hiver la nuit du 24 au 25 octobre 2026 : ouvert à 18h CEST (16h UTC), fermé à 18h CET (17h UTC).
    assert.equal(ouvertureDuTexte('2026-10-25').toISOString(), '2026-10-24T16:00:00.000Z');
    assert.equal(fermetureDuTexte('2026-10-25').toISOString(), '2026-10-25T17:00:00.000Z');
    assert.equal(fermetureDuTexte('2026-10-25').getTime() - ouvertureDuTexte('2026-10-25').getTime(), 25 * 3_600_000);
    // Passage à l'heure d'été la nuit du 27 au 28 mars 2027 : ouvert à 18h CET (17h UTC), fermé à 18h CEST (16h UTC).
    assert.equal(ouvertureDuTexte('2027-03-28').toISOString(), '2027-03-27T17:00:00.000Z');
    assert.equal(fermetureDuTexte('2027-03-28').toISOString(), '2027-03-28T16:00:00.000Z');
    assert.equal(fermetureDuTexte('2027-03-28').getTime() - ouvertureDuTexte('2027-03-28').getTime(), 23 * 3_600_000);
    for (const [jourDeJeu, veille] of [['2026-10-25', '2026-10-24'], ['2026-10-26', '2026-10-25'], ['2027-03-28', '2027-03-27'], ['2027-03-29', '2027-03-28']] as const) {
      const avant = new Date(instantParis(veille, 17, 59).getTime() + 59_000);
      assert.equal(texteOuvert(jourDeJeu, avant), false, `${jourDeJeu} à 17:59:59`);
      assert.equal(texteOuvert(jourDeJeu, instantParis(veille, 18, 0)), true, `${jourDeJeu} à 18:00:00`);
    }
  });
});

describe('les réglages des textes', () => {
  test('en local, l’exemple par défaut ; FICHIER_TEXTES en local seulement ; en ligne, toujours le vrai lot', () => {
    const local = lireReglagesTextes({}, { enLigne: false });
    assert.equal(local.fichier, join(RACINE_DU_JEU, LOT_LOCAL));
    assert.equal(local.confirmations, join(RACINE_DU_JEU, 'textes', 'confirmations.json'));
    assert.deepEqual(local.manquants, ['PREMIER_JOUR']);
    assert.deepEqual(local.refuses, []);
    assert.equal(lireReglagesTextes({ FICHIER_TEXTES: '/tmp/lot.json' }, { enLigne: false }).fichier, '/tmp/lot.json');
    for (const env of [{ FICHIER_TEXTES: 'x.json', CI: 'true' }, { FICHIER_TEXTES: 'x.json', GITHUB_ACTIONS: 'true' }]) {
      assert.deepEqual(lireReglagesTextes(env, { enLigne: false }).refuses, ['FICHIER_TEXTES']);
    }
    const enLigne = lireReglagesTextes({ PREMIER_JOUR: P, CONTAINER: 'web-1', FICHIER_TEXTES: 'textes/exemple.json' }, { enLigne: true });
    assert.equal(enLigne.fichier, join(RACINE_DU_JEU, LOT_EN_LIGNE));
    assert.deepEqual(enLigne.refuses, ['FICHIER_TEXTES']);
    assert.equal(enLigne.premierJour, P);
    assert.deepEqual(enLigne.manquants, []);
  });

  test('PREMIER_JOUR illisible : signalé par son nom, jamais par sa valeur', () => {
    for (const v of ['2027-02-30', 'lundi', '15/02/2027']) {
      const r = lireReglagesTextes({ PREMIER_JOUR: v }, { enLigne: false });
      assert.equal(r.premierJour, null);
      assert.deepEqual(r.manquants, ['PREMIER_JOUR']);
      assert.ok(!JSON.stringify(r).includes(v));
    }
  });
});

function jourSuivant(d: string): string {
  const x = new Date(d + 'T12:00:00Z');
  x.setUTCDate(x.getUTCDate() + 1);
  return x.toISOString().slice(0, 10);
}

// Les types des mutations restent ceux du contrat : un test qui casse le format le fait exprès.
export type _Typage = TexteDuLot;

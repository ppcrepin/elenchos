// Le lot de lancement (D-075 ; jeu/textes/FORMAT.md, partie 2 et C4) : un lot court, qui ouvre le jeu et s'allonge
// ensuite par la fin. Sans base. Aucun texte d'un lot : le lot inventé (outils/lot-invente.ts), coupé par
// `lotDeLancement`.
//
// Ce qui est vérifié : C4 (3 textes d'entrée, au moins 7 du jour, réserve facultative) ; les contrôles à fenêtre (C20 à
// C23) ne bloquent un lot de lancement plus court que la fenêtre que si la première fenêtre complète échouera quoi
// qu'on ajoute ; un lot sans la clé ne change pas ; la clé est facultative pour C1, et d'un seul type.

import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, test } from 'node:test';
import type { FichierTextes } from '../../src/contrat.ts';
import {
  controlerLot, empreinteDuTexte, estBloquant, formePossible, groupesPossibles, JOURS_DU_LANCEMENT, ligneDuConstat, melangePossible,
  sensPossibles, type Controle, type OptionsControle, type Verdict,
} from '../../src/serveur/controles-textes.ts';
import { controlerLesTextes } from '../../outils/controle-textes.ts';
import { lotDeLancement, lotInvente } from '../../outils/lot-invente.ts';

const P = '2026-12-22'; // le premier jour visé pour la sortie (D-075), un mardi
const COMPLET = lotInvente({ jours: 80, reserves: 3, premierJour: P });

function muter(lot: FichierTextes, f: (l: any) => void): FichierTextes {
  const copie = structuredClone(lot) as any;
  f(copie);
  for (const t of copie.textes) t.empreinte = empreinteDuTexte(t);
  return copie as FichierTextes;
}
const duJour = (l: any) => l.textes.filter((t: any) => t.role === 'jour');
const bloquants = (v: Verdict) => new Set(v.constats.filter((x) => estBloquant(x)).map((x) => x.controle));
function passe(lot: FichierTextes, o: OptionsControle = { premierJour: P }): Verdict {
  const v = controlerLot(lot, o);
  assert.equal(v.ok, true, v.constats.filter(estBloquant).map(ligneDuConstat).join(' / '));
  return v;
}
function refuse(lot: FichierTextes, ctrl: Controle, o: OptionsControle = { premierJour: P }): Verdict {
  const v = controlerLot(lot, o);
  assert.equal(v.ok, false);
  assert.ok(bloquants(v).has(ctrl), `${ctrl} attendu : ${v.constats.filter(estBloquant).map(ligneDuConstat).join(' / ')}`);
  return v;
}
/** Retourne le sens d'un texte, et les pôles de ses raisons avec lui (C13). */
function sensA(t: any, s: 0 | 1): void {
  if (t.sens === s) return;
  t.sens = s;
  for (const r of t.raisons) if (r.pole !== 'aucun') r.pole = 1 - r.pole;
}

describe('C4 : le nombre de textes d’un lot de lancement', () => {
  test('3 textes d’entrée et 7 du jour, sans réserve : le lot passe, avec la note « lot de lancement »', () => {
    assert.equal(JOURS_DU_LANCEMENT, 7);
    const v = passe(lotDeLancement(COMPLET, 7));
    const note = v.constats.find((x) => x.controle === 'C4' && x.motif === 'lot de lancement');
    assert.equal(note?.sorte, 'note');
    assert.equal(note?.ou, 'lancement:jours:7:reserve:0');
    // Les seules notes : jours couverts, lot de lancement, groupes pris dans le fichier.
    assert.deepEqual(v.constats.map((x) => `${x.controle}:${x.motif}`).sort(),
      ['C22:groupes pris dans le fichier', 'C4:jours couverts', 'C4:lot de lancement']);
  });

  test('6 textes du jour, ou 2 textes d’entrée : refusé', () => {
    refuse(lotDeLancement(COMPLET, 6), 'C4');
    refuse(muter(lotDeLancement(COMPLET, 7), (l) => { l.textes = l.textes.filter((t: any) => t.id !== 'T03'); }), 'C4');
  });

  test('une réserve reste permise (C28 la contrôle) ; sans la clé, le même lot est refusé (56 du jour, 3 de réserve)', () => {
    passe(lotDeLancement(COMPLET, 7, { reserves: 2 }));
    const sans = refuse(lotDeLancement(COMPLET, 7, { lancement: false }), 'C4');
    assert.deepEqual(sans.constats.filter((x) => x.controle === 'C4' && estBloquant(x)).map((x) => x.ou).sort(), ['jour', 'reserve']);
    // `lancement: false` vaut l'absence de la clé.
    const faux = muter(lotDeLancement(COMPLET, 7), (l) => { l.lot.lancement = false; });
    refuse(faux, 'C4');
  });

  test('C1 : la clé est facultative, mais d’un seul type (booléen) ; le lot complet sans elle ne change pas', () => {
    refuse(muter(lotDeLancement(COMPLET, 7), (l) => { l.lot.lancement = 'oui'; }), 'C1');
    const complet = lotInvente({ premierJour: P });
    const v = passe(complet);
    assert.ok(!v.constats.some((x) => x.motif === 'lot de lancement'));
    // Un lot complet qui garde la clé passe aussi : ses fenêtres sont toutes complètes, rien d'autre ne change.
    passe({ ...complet, lot: { ...complet.lot, lancement: true } });
  });
});

describe('les contrôles à fenêtre sur un lot de lancement : ce qui reste possible', () => {
  test('C20 : 1 rejet sur 7 passe (21 textes à venir) ; 20 adoptions sur 20 bloquent (plus de 18 sur 28)', () => {
    const un = muter(lotDeLancement(COMPLET, 7), (l) => {
      for (const t of duJour(l)) if (t.rang !== 2) Object.assign(t.vote, { issue: 'adopte', etape: 'navette' });
    });
    assert.ok(!bloquants(controlerLot(un, { premierJour: P })).has('C20'));
    // Le même lot sans la clé (et avec assez de textes pour C4) jugerait l'impossible : on le vérifie sur la règle seule.
    assert.equal(melangePossible(1, 6, 28), true);
    const vingt = muter(lotDeLancement(COMPLET, 20), (l) => {
      for (const t of duJour(l)) Object.assign(t.vote, { issue: 'adopte', etape: 'navette' });
    });
    refuse(vingt, 'C20');
    assert.equal(melangePossible(0, 18, 28), true); // 18 adoptions : 10 rejets restent possibles
    assert.equal(melangePossible(0, 19, 28), false);
    assert.equal(melangePossible(18, 0, 28), true);
    assert.equal(melangePossible(19, 0, 28), false);
  });

  test('C21 : une forme vue 3 fois adoptée passe dans 7 textes du jour, bloque dans un lot complet et quand la place manque', () => {
    const tramways = (l: any, rangs: number[]) => {
      for (const t of duJour(l)) if (rangs.includes(t.rang)) t.titre = `Tramways de l'essai numéro ${t.rang}`;
    };
    // Rangs 1, 3 et 5 : adoptés (le lot inventé alterne).
    assert.ok(!bloquants(controlerLot(muter(lotDeLancement(COMPLET, 7), (l) => tramways(l, [1, 3, 5])), { premierJour: P })).has('C21'));
    refuse(muter(lotInvente({ premierJour: P }), (l) => tramways(l, [1, 3, 5])), 'C21');
    // 27 textes du jour : 1 place ; six adoptions du même mot en demandent 3 rejets.
    refuse(muter(lotDeLancement(COMPLET, 27), (l) => tramways(l, [1, 3, 5, 7, 9, 11])), 'C21');
    assert.equal(formePossible(3, 0, 2), true);
    assert.equal(formePossible(3, 0, 1), false);
    assert.equal(formePossible(0, 5, 3), true); // 3 adoptions pour 5 rejets : 2·3 ≥ 5
    assert.equal(formePossible(2, 0, 0), true); // moins de 3 occurrences
  });

  test('C22 : un groupe absent du lot (open data) ne bloque pas 7 textes du jour, mais bloque 80 textes (4 places)', () => {
    const lot7 = lotDeLancement(COMPLET, 7);
    const ifs = { libelle: 'Groupe inventé des Ifs', chambre: 'assemblee' as const, legislature: 99, identifiant: 'PO000099' };
    const organes = { groupes: [...lot7.groupes, ifs] };
    assert.ok(!bloquants(controlerLot(lot7, { premierJour: P, organes })).has('C22'));
    const v = refuse(lotDeLancement(COMPLET, 80), 'C22', { premierJour: P, organes });
    assert.ok(v.constats.some((x) => x.controle === 'C22' && x.ou?.endsWith('PO000099')));
    assert.equal(groupesPossibles(new Map([['a', 5], ['b', 5], ['c', 0]]), 77), true);
    assert.equal(groupesPossibles(new Map([['a', 40], ['b', 40], ['c', 0]]), 4), false);
    assert.equal(groupesPossibles(new Map([['a', 4], ['b', 2]]), 0), true); // exact : part égale 3, de 2 à 4
    assert.equal(groupesPossibles(new Map([['a', 5], ['b', 1]]), 0), false);
  });

  test('C23 : tout en sens 0 passe à 7 textes du jour (1 par tension), bloque à 40 (16 places pour 32 textes manquants)', () => {
    const tout0 = (l: any) => { for (const t of duJour(l)) sensA(t, 0); };
    assert.ok(!bloquants(controlerLot(muter(lotDeLancement(COMPLET, 7), tout0), { premierJour: P })).has('C23'));
    refuse(muter(lotDeLancement(COMPLET, 40), tout0), 'C23');
    const de = (tension: 'S' | 'T', s0: number, s1: number) => [
      ...Array.from({ length: s0 }, () => ({ tension, sens: 0 as const })), ...Array.from({ length: s1 }, () => ({ tension, sens: 1 as const }))];
    assert.equal(sensPossibles(de('S', 4, 0), 3), true);
    assert.equal(sensPossibles(de('S', 4, 0), 2), false);
    // « T » (D-064) : 1 « tradition » pour 3 « changement » passe ; 0 pour 4 demande 2 textes de sens 0 (2 pour 4).
    assert.equal(sensPossibles(de('T', 1, 3), 0), true);
    assert.equal(sensPossibles(de('T', 0, 4), 2), true);
    assert.equal(sensPossibles(de('T', 0, 4), 1), false);
    assert.equal(sensPossibles(de('T', 4, 0), 2), false); // l'exception ne vaut que dans un sens : il faut 3 de sens 1
    assert.equal(sensPossibles(de('T', 4, 0), 3), true);
  });

  test('C25 ne change pas : sept textes d’une même commission parmi 3 + 7 bloquent déjà', () => {
    const com = COMPLET.commissions[0]!.libelle;
    refuse(muter(lotDeLancement(COMPLET, 7), (l) => {
      for (const t of l.textes) {
        t.commission = com;
        if (t.auteur.type === 'commission') t.auteur.libelle = com;
      }
      l.commissions = l.commissions.filter((x: any) => x.libelle === com);
    }), 'C25');
  });

  test('l’allongement du lot de lancement passe aussi : 7, puis 20 (toujours de lancement), puis le lot complet sans la clé', () => {
    const complet = lotInvente({ premierJour: P });
    passe(lotDeLancement(complet, 7));
    passe(lotDeLancement(complet, 20));
    passe(lotDeLancement(complet, 63, { reserves: 3, lancement: false }));
  });
});

describe('l’outil de contrôle, `--lancement` : le lot comme lot de lancement, avant la mise sous scellés', () => {
  test('sans la clé, 7 textes du jour bloquent (C4) ; avec `--lancement`, ils passent, et le fichier ne change pas', () => {
    const dossier = mkdtempSync(join(tmpdir(), 'elenchos-lancement-'));
    try {
      const f = join(dossier, 'lot.json');
      const octets = JSON.stringify(lotDeLancement(COMPLET, 7, { lancement: false }), null, 2);
      writeFileSync(f, octets);
      const sans = controlerLesTextes({ fichiers: [f], premierJour: P, comptes: true, maintenant: new Date('2026-12-21T11:00:00Z') });
      assert.ok(sans.lignes.some((l) => /^  C4 : 2 bloquants/.test(l)), sans.lignes.join(' / ')); // 56 du jour, 3 de réserve
      assert.equal(sans.problemes.length, 1); // un lot `final` qui échoue fait échouer l'outil
      const avec = controlerLesTextes({ fichiers: [f], premierJour: P, comptes: true, lancement: true, maintenant: new Date('2026-12-21T11:00:00Z') });
      assert.ok(avec.lignes[0]?.includes('comme lot de lancement') && avec.lignes[0].includes(' OK.'), avec.lignes.join(' / '));
      assert.ok(avec.lignes.some((l) => /^  C4 : [0-9]+ notes$/.test(l)), avec.lignes.join(' / ')); // dont « lot de lancement »
      assert.deepEqual(avec.problemes, []);
      assert.equal(readFileSync(f, 'utf8'), octets);
      // Un fichier illisible garde son verdict (C1).
      writeFileSync(f, '{');
      assert.ok(controlerLesTextes({ fichiers: [f], comptes: true, lancement: true }).lignes.some((l) => l.startsWith('  C1 : 1 bloquants')));
    } finally {
      rmSync(dossier, { recursive: true, force: true });
    }
  });
});

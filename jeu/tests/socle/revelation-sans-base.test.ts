// La révélation, sans base (travail 2-7 ; src/serveur/routes/revelation.ts) : le jour qui se révèle, le moment où les
// titres du dimanche se figent (18h10), le dernier dimanche pour le planificateur, la reprise quand une étape a disparu
// (E3 ; CONTRAT.md, 2.9 : « le serveur donne la suivante »), la ligne d'erratum (règle 20).

import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { EtapeRevelation } from '../../src/contrat.ts';
import { instantParis } from '../../src/serveur/horloge.ts';
import { typographier } from '../../src/serveur/phrases.ts';
import { dernierDimanche, jourRevele, ligneErratum, remplaceLaMarque, repriseDans, titresFigeables } from '../../src/serveur/routes/revelation.ts';

const A = (jour: string, h: number, m = 0, s = 0) => new Date(instantParis(jour, h, m).getTime() + s * 1000);

test('le jour qui se révèle : celui qui a fini au dernier 18h (17:59:59 contre 18:00:00, changement d’heure compris)', () => {
  assert.equal(jourRevele(A('2026-10-19', 17, 59, 59)), '2026-10-18');
  assert.equal(jourRevele(A('2026-10-19', 18)), '2026-10-19');
  assert.equal(jourRevele(A('2026-10-20', 9)), '2026-10-19');
  // Le dimanche 25 octobre 2026, Paris passe à l'heure d'hiver : 18h y est à 17h UTC.
  assert.equal(jourRevele(new Date('2026-10-25T16:59:59Z')), '2026-10-24');
  assert.equal(jourRevele(new Date('2026-10-25T17:00:00Z')), '2026-10-25');
});

test('les titres d’un dimanche se figent à 18h11 (la fin du retard permis, et une minute) ; le planificateur prend le dernier dimanche', () => {
  assert.equal(titresFigeables('2026-10-25', A('2026-10-25', 18, 10, 59)), false);
  assert.equal(titresFigeables('2026-10-25', A('2026-10-25', 18, 11)), true);
  assert.equal(dernierDimanche(A('2026-10-26', 4, 5)), '2026-10-25');
  assert.equal(dernierDimanche(A('2026-10-31', 17)), '2026-10-25');
  assert.equal(dernierDimanche(A('2026-11-01', 18, 5)), '2026-10-25');
  assert.equal(dernierDimanche(A('2026-11-01', 18, 10)), '2026-10-25');
  assert.equal(dernierDimanche(A('2026-11-01', 18, 11)), '2026-11-01');
});

test('la reprise : l’étape vue ; disparue, la suivante ; à la fin ou sans étape vue, depuis le début', () => {
  const F = '00000000-0000-4000-8000-0000000000f1';
  const M = '00000000-0000-4000-8000-0000000000a2';
  const e = (id: string) => ({ id }) as EtapeRevelation;
  const etapes = [e(`a-${F}-1`), e(`a-${F}-3`), e(`a-${M}-1`), e('vote'), e('auteurs'), e(`t-${F}-devin`), e(`s-${F}`), e(`t-${M}-fidele`)];
  const cercles = [F, M];
  assert.equal(repriseDans(null, etapes, cercles), null);
  assert.equal(repriseDans('fin', etapes, cercles), null);
  assert.equal(repriseDans('vote', etapes, cercles), 'vote');
  // La carte 2 de F est partie avec son auteur : on reprend à la carte 3.
  assert.equal(repriseDans(`a-${F}-2`, etapes, cercles), `a-${F}-3`);
  // Un cercle quitté : ses attributions sont parties ; on reprend à la première attribution (second tour, constat 5 :
  // avant, « on reprend au vote », qui sautait celles des cercles d'après lui).
  const Q = '00000000-0000-4000-8000-0000000000c3';
  assert.equal(repriseDans(`a-${Q}-1`, etapes, cercles), `a-${F}-1`);
  // Un titre d'un cercle quitté : le premier titre du premier cercle, pas l'étape d'après tous les titres.
  assert.equal(repriseDans(`t-${Q}-devin`, etapes, cercles), `t-${F}-devin`);
  // Un cercle quitté puis retrouvé le même soir : au dernier rang, sans étape ; de même.
  assert.equal(repriseDans(`t-${Q}-devin`, etapes, [F, M, Q]), `t-${F}-devin`);
  // Le Mystère de F n'a plus de titulaire : on reprend à la surprise de F.
  assert.equal(repriseDans(`t-${F}-mystere`, etapes, cercles), `s-${F}`);
  // La dernière étape a disparu : on reprend à celle qui reste en dernier.
  assert.equal(repriseDans(`t-${M}-mystere`, etapes.slice(0, 7), cercles), `s-${F}`);
  assert.equal(repriseDans('quelconque', etapes, cercles), null);
});

test('la ligne d’erratum : « Corrigé le … : … » ; rien pour une erreur d’étiquette, qui ne se montre pas', () => {
  assert.equal(ligneErratum(null), null);
  assert.equal(ligneErratum({ date: '2026-11-12', sorte: 'revele', texte: 'le vote a eu lieu le 3 juin, pas le 3 mai' }),
    typographier('Corrigé le 12 novembre : le vote a eu lieu le 3 juin, pas le 3 mai.'));
  assert.equal(ligneErratum({ date: '2026-11-01', sorte: 'repondu', texte: 'la mesure touchait les collèges.' }),
    typographier('Corrigé le 1er novembre : la mesure touchait les collèges.'));
  assert.equal(ligneErratum({ date: '2026-11-12', sorte: 'etiquette', texte: 'un pôle' }), null);
});

test('la marque de la révélation ne recule pas ; « fin » reste ; une étape qui n’est plus dans la révélation se place avant les cercles de sa sorte', () => {
  const A = '00000000-0000-4000-8000-00000000000a';
  const B = '00000000-0000-4000-8000-00000000000b';
  const Q = '00000000-0000-4000-8000-00000000000c'; // quitté
  const miens = [A, B];
  // Les étapes de la révélation du moment : Le Mystère de B n'y est plus (son titulaire est parti).
  const presentes = new Set(['vote', `b-${A}-sans_faute`, `b-${B}-pas_de_cote`, `b-${B}-sans_faute`, `t-${A}-devin`, `t-${A}-fidele`,
    `t-${B}-devin`, 'phrase']);
  assert.equal(remplaceLaMarque('vote', `t-${A}-devin`, miens, (id) => presentes.has(id)), false, '« Revoir » repart du début');
  assert.equal(remplaceLaMarque(`b-${B}-pas_de_cote`, `b-${A}-sans_faute`, miens, (id) => presentes.has(id)), true);
  assert.equal(remplaceLaMarque(`t-${A}-fidele`, `t-${B}-devin`, miens, (id) => presentes.has(id)), false, 'un cercle d’avant');
  assert.equal(remplaceLaMarque(`t-${A}-devin`, `t-${A}-devin`, miens, (id) => presentes.has(id)), true);
  assert.equal(remplaceLaMarque('fin', 'phrase', miens, (id) => presentes.has(id)), true);
  assert.equal(remplaceLaMarque('phrase', 'fin', miens, (id) => presentes.has(id)), false);
  assert.equal(remplaceLaMarque(`t-${A}-devin`, `t-${Q}-fidele`, miens, (id) => presentes.has(id)), true, 'quitté : avant les titres de tous les cercles');
  assert.equal(remplaceLaMarque(`b-${B}-sans_faute`, `t-${Q}-fidele`, miens, (id) => presentes.has(id)), false, 'mais après les badges');
  // Une étape qui n'est plus dans la révélation, même d'un cercle resté, se place de même (second tour, constat 5).
  assert.equal(remplaceLaMarque(`t-${A}-devin`, `t-${B}-mystere`, miens, (id) => presentes.has(id)), true, 'partie : avant les titres de tous les cercles');
  assert.equal(remplaceLaMarque(`b-${B}-sans_faute`, `t-${B}-mystere`, miens, (id) => presentes.has(id)), false, 'mais après les badges');
  assert.equal(remplaceLaMarque(`t-${A}-devin`, `t-${B}-devin`, miens, (id) => presentes.has(id)), false, 'présente : à son rang');
});

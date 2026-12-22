// La partition de la vidéo de découverte : la liste des notes, chacune à son temps, en secondes depuis l'image 0.
// Version d'essai du moteur (22 décembre 2026) : elle sera remplacée par la partition écrite d'après la direction
// musicale de la Direction artistique et les temps du découpage d'UX.

import type { Instrument } from './musique.ts';

export interface Evenement {
  t: number;
  instrument: Instrument;
  note?: string | number;
  accord?: (string | number)[];
  duree?: number;
  force?: number;
  pedale?: boolean;
  gain?: number; // en dB
  reverb?: number; // part envoyée à la réverbération, de 0 à 1
  pan?: number;
  attaque?: number;
  relache?: number;
  ouverture?: number;
  brillance?: number;
  largeur?: number;
  haut?: number;
  bas?: number;
  depuis?: number;
  vers?: number;
}

// --- Esquisse sonore (22 décembre 2026) ----------------------------------------------------------------------------
// Ré mineur, 76 à la noire, mesures à quatre temps. Un motif de piano, montant puis qui retombe ; les cordes entrent à
// la mesure 5 ; un battement de cœur et un souffle montent aux mesures 9 et 10, puis 0,7 s de silence ; le frisson tombe
// en fa majeur (la lumière après le mineur), avec le verre dans l'aigu ; puis le motif revient, apaisé.
const NOIRE = 60 / 76, MESURE = 4 * NOIRE;
const a = (mesure: number, temps = 0): number => mesure * MESURE + temps * NOIRE;
const E: Evenement[] = [];
const GRILLE: [string, string[], string[]][] = [
  // basse de piano, accord des cordes
  ['D2', ['D3', 'A3', 'F4'], ['A2']], ['Bb1', ['D3', 'F3', 'Bb3'], ['F2']], ['F2', ['C3', 'F3', 'A3'], ['C3']], ['C2', ['C3', 'E3', 'G3'], ['G2']],
];
const MOTIF: [number, string, number][][] = [
  [[0, 'A4', 0.5], [1, 'D5', 0.55], [2, 'E5', 0.55], [3, 'F5', 0.62]],
  [[1, 'E5', 0.5], [2, 'D5', 0.45]],
  [[0, 'A4', 0.5], [1, 'C5', 0.55], [2, 'D5', 0.55], [3, 'E5', 0.6]],
  [[1, 'D5', 0.5], [2, 'C5', 0.45], [3, 'G4', 0.4]],
];
const silence = 0.7; // le silence avant le frisson
for (let m = 0; m < 10; m++) {
  const [b, cordes, quinte] = GRILLE[m % 4] as [string, string[], string[]];
  const finCoupee = m === 9;
  const duree = finCoupee ? MESURE - silence : MESURE * 0.98;
  E.push({ t: a(m), instrument: 'piano', note: b, force: 0.42, duree });
  E.push({ t: a(m), instrument: 'piano', note: quinte[0] as string, force: 0.3, duree });
  if (m < 8) for (const [temps, note, force] of MOTIF[m % 4] as [number, string, number][]) {
    E.push({ t: a(m, temps), instrument: 'piano', note, force, duree: 1.6 });
    if (m >= 4) E.push({ t: a(m, temps), instrument: 'piano', note: (note as string).replace(/\d$/, (o) => String(Number(o) + 1)), force: force * 0.45, duree: 1.4 });
  }
  if (m >= 4) {
    E.push({ t: a(m) - 0.15, instrument: 'cordes', accord: cordes, duree: duree, force: 0.32 + 0.04 * (m - 4), attaque: m === 4 ? 2.4 : 0.9, relache: finCoupee ? 0.12 : 1.1, ouverture: 1400 + 200 * (m - 4) });
    E.push({ t: a(m), instrument: 'basse', note: b, duree, force: 0.35, relache: finCoupee ? 0.1 : 1.2 });
  }
  if (m === 8 || m === 9) for (const temps of [0, 2]) {
    if (m === 9 && temps === 2) continue;
    E.push({ t: a(m, temps), instrument: 'battement', force: 0.55 });
    E.push({ t: a(m, temps) + 0.28, instrument: 'battement', force: 0.32, haut: 80, bas: 42 });
  }
}
// Le souffle monte sur la mesure 10, puis se coupe net : le silence.
E.push({ t: a(9), instrument: 'souffle', duree: MESURE - silence, force: 0.55, depuis: 200, vers: 6000, reverb: 0.15 });
// Le frisson : fa majeur large, piano dans l'aigu, verre, basse profonde.
const F = a(10);
E.push({ t: F, instrument: 'cordes', accord: ['F2', 'C3', 'F3', 'A3', 'C4', 'F4'], duree: MESURE * 2, force: 0.6, attaque: 0.25, relache: 2.5, ouverture: 2600, largeur: 1.2 });
E.push({ t: F, instrument: 'basse', note: 'F1', duree: MESURE * 2, force: 0.55, attaque: 0.05, relache: 2 });
E.push({ t: F, instrument: 'battement', force: 0.75, haut: 70, bas: 38 });
for (const [n, f] of [['F3', 0.55], ['C4', 0.5], ['A4', 0.55], ['F5', 0.6], ['A5', 0.5], ['C6', 0.45]] as [string, number][]) E.push({ t: F, instrument: 'piano', note: n, force: f, pedale: true, reverb: 0.5 });
E.push({ t: F + 0.02, instrument: 'verre', note: 'C7', force: 0.45, reverb: 0.6 });
E.push({ t: F + NOIRE * 2, instrument: 'verre', note: 'F6', force: 0.3, reverb: 0.6 });
// Le motif revient, apaisé, sur do puis ré mineur, et la fin sur fa.
const R = a(12);
for (const [k, [temps, note, force]] of ([[0, 'A5', 0.4], [1, 'G5', 0.36], [2, 'F5', 0.34], [3, 'E5', 0.3], [4, 'F5', 0.34]] as [number, string, number][]).entries()) E.push({ t: R + temps * NOIRE * 1.1, instrument: 'piano', note, force, duree: k === 4 ? 6 : 1.8, reverb: 0.5 });
E.push({ t: R, instrument: 'cordes', accord: ['C3', 'G3', 'E4'], duree: MESURE, force: 0.3, attaque: 1.2, relache: 1.5, ouverture: 1300 });
E.push({ t: R + MESURE, instrument: 'cordes', accord: ['F2', 'C3', 'A3', 'F4'], duree: MESURE * 1.5, force: 0.32, attaque: 0.8, relache: 3, ouverture: 1200 });
E.push({ t: R + MESURE, instrument: 'basse', note: 'F1', duree: MESURE * 1.5, force: 0.35, relache: 3 });

export const PARTITION: readonly Evenement[] = E;

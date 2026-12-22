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

/** Un essai : quelques mesures pour vérifier chaque instrument. */
export const PARTITION: readonly Evenement[] = [
  { t: 0.0, instrument: 'cordes', accord: ['A2', 'E3', 'A3', 'C4'], duree: 5, force: 0.5, attaque: 1.5 },
  { t: 0.5, instrument: 'piano', note: 'E4', force: 0.5, pedale: true },
  { t: 1.0, instrument: 'piano', note: 'A4', force: 0.55, pedale: true },
  { t: 1.5, instrument: 'piano', note: 'C5', force: 0.6, pedale: true },
  { t: 2.0, instrument: 'piano', note: 'B4', force: 0.5, pedale: true },
  { t: 3.0, instrument: 'battement', force: 0.6 },
  { t: 3.3, instrument: 'battement', force: 0.4 },
  { t: 3.5, instrument: 'souffle', duree: 2.0, force: 0.5 },
  { t: 6.0, instrument: 'verre', note: 'E6', force: 0.5 },
  { t: 6.0, instrument: 'basse', note: 'A1', duree: 3, force: 0.5 },
];

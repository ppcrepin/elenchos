// La musique de la vidéo de découverte, synthétisée par programme : aucun son enregistré, aucun morceau existant.
// Le moteur joue une partition (partition.ts) : des notes de piano, des nappes de cordes, des sons de verre, un battement
// grave et des souffles, puis une réverbération de salle. Sortie : WAV stéréo, 48 kHz, 32 bits flottants. Le niveau final
// (environ -16 LUFS, crêtes sous -1,5 dBTP) est réglé par ffmpeg (loudnorm) au moment du mélange avec l'image.
//
// Usage : node outils/video/musique.ts <sortie.wav> [--debut s] [--fin s]
//
// Tout est déterministe : le bruit vient d'un tirage fixe, deux rendus donnent les mêmes échantillons.

import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { PARTITION, type Evenement } from './partition.ts';

export const FE = 48000; // fréquence d'échantillonnage

// --- Outils ------------------------------------------------------------------------------------------------------
/** La fréquence d'une note MIDI (69 = la 440). */
export const hz = (m: number): number => 440 * 2 ** ((m - 69) / 12);
const NOTES: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
/** Une note écrite « A3 », « C#4 », « Eb2 » en numéro MIDI (C4 = 60). */
export function midi(n: string | number): number {
  if (typeof n === 'number') return n;
  const r = /^([A-G])(#|b)?(-?\d)$/.exec(n);
  if (!r) throw new Error(`note illisible : ${n}`);
  return 12 * (Number(r[3]) + 1) + (NOTES[r[1] as string] as number) + (r[2] === '#' ? 1 : r[2] === 'b' ? -1 : 0);
}
/** Un tirage fixe (xorshift), pour que deux rendus donnent les mêmes échantillons. */
function hasard(graine: number): () => number {
  let s = graine >>> 0 || 1;
  return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296 * 2 - 1; };
}
const dB = (x: number): number => 10 ** (x / 20);
/** Les 50 dernières millisecondes d'une note s'effacent : jamais de coupure franche, donc jamais de clic. */
const queue = (i: number, longueur: number): number => Math.min(1, (longueur - i) / (0.05 * FE));

/** Une piste stéréo. */
export class Piste {
  n: number; g: Float32Array; d: Float32Array;
  constructor(n: number) { this.n = n; this.g = new Float32Array(n); this.d = new Float32Array(n); }
  ajouter(i: number, v: number, pan: number): void {
    if (i < 0 || i >= this.n) return;
    // Panoramique à puissance constante : pan de -1 (gauche) à 1 (droite).
    const a = (pan + 1) * Math.PI / 4;
    this.g[i] = (this.g[i] as number) + v * Math.cos(a);
    this.d[i] = (this.d[i] as number) + v * Math.sin(a);
  }
}

/** Un filtre passe-bas à deux pôles (variable d'état de Chamberlin, stable sous FE / 6). */
class PasseBas {
  private b = 0; private p = 0;
  traiter(x: number, fc: number, q = 0.7): number {
    const f = 2 * Math.sin(Math.PI * Math.min(fc, FE / 6) / FE);
    const h = x - this.b - this.p / q;
    this.p += f * h;
    this.b += f * this.p;
    return this.b;
  }
}

// --- Les instruments ----------------------------------------------------------------------------------------------
/**
 * Le piano : synthèse additive. Dix partiels un peu inharmoniques (raideur de la corde), deux cordes très légèrement
 * désaccordées par note (le battement lent qui fait « chanter » un piano), une décroissance à deux pentes (rapide, puis
 * lente), un étouffoir au relâché sauf pédale, et le petit souffle du marteau.
 */
function piano(p: Piste, e: Evenement, alea: () => number): void {
  const m = midi(e.note ?? 'C4'), f0 = hz(m), v = e.force ?? 0.6;
  const debut = Math.round(e.t * FE);
  const tenue = e.pedale ? 12 : (e.duree ?? 1.5);
  const longueur = Math.min(Math.round((tenue + 1.2) * FE), p.n - debut);
  const B = 0.00012 * (f0 / 261.6) ** 0.8; // inharmonicité, plus forte dans l'aigu
  const pan = Math.max(-0.6, Math.min(0.6, (m - 64) / 40)) + (e.pan ?? 0);
  const relache = Math.round(tenue * FE);
  for (let n = 1; n <= 10; n++) {
    const fn = n * f0 * Math.sqrt(1 + B * n * n);
    if (fn > 16000) break;
    // Brillance : un coup fort fait sonner les partiels aigus.
    // Dans le grave, le fondamental d'un vrai piano est faible : ce sont les partiels qui portent la note (et un
    // haut-parleur de téléphone ne rend rien sous 200 Hz).
    const grave = n === 1 ? Math.min(1, (f0 / 180) ** 0.9) : n === 2 ? Math.min(1, (2 * f0 / 180) ** 0.5) : 1;
    const an = (1 / n ** 1.15) * Math.exp(-(n - 1) * (0.42 - 0.25 * v)) * (n === 2 ? 0.8 : 1) * grave;
    const t2 = 5.5 * (196 / f0) ** 0.55 / n ** 0.55; // pente lente, en secondes
    const t1 = t2 / 7;
    for (const cents of [-0.9, 0.9]) {
      const w = 2 * Math.PI * fn * 2 ** (cents / 1200) / FE;
      let c = Math.cos(w * 0), s = Math.sin(w * 0);
      const cw = Math.cos(w), sw = Math.sin(w);
      const phase = alea() * Math.PI;
      const c0 = Math.cos(phase), s0 = Math.sin(phase);
      c = c0; s = s0;
      for (let i = 0; i < longueur; i++) {
        const t = i / FE;
        const att = Math.min(1, i / (0.003 * FE));
        let env = 0.55 * Math.exp(-t / t1) + 0.45 * Math.exp(-t / t2);
        if (i > relache) env *= Math.exp(-(i - relache) / (0.18 * FE)); // l'étouffoir
        p.ajouter(debut + i, 0.5 * v * an * att * env * queue(i, longueur) * s, pan);
        const c2 = c * cw - s * sw; s = s * cw + c * sw; c = c2; // l'oscillateur tourne, sans appel à sin
      }
    }
  }
  // Le marteau : 12 ms de souffle filtré, très bas.
  const f = new PasseBas();
  for (let i = 0; i < 0.012 * FE; i++) {
    const x = f.traiter(alea(), Math.min(9000, f0 * 6), 1.2) * Math.exp(-i / (0.003 * FE));
    p.ajouter(debut + i, 0.05 * v * x, pan);
  }
}

/**
 * Les cordes : cinq dents de scie désaccordées par note (un petit ensemble), adoucies (PolyBLEP), passées dans un filtre
 * passe-bas qui s'ouvre avec la note, une attaque lente et un vibrato qui vient après la première demi-seconde.
 */
function cordes(p: Piste, e: Evenement, alea: () => number): void {
  const notes = (e.accord ?? [e.note ?? 'C4']).map(midi);
  const v = e.force ?? 0.4, attaque = e.attaque ?? 1.2, relache = e.relache ?? 1.8, duree = e.duree ?? 4;
  const debut = Math.round(e.t * FE);
  const longueur = Math.min(Math.round((duree + 2 * relache) * FE), p.n - debut);
  const ouverture = e.ouverture ?? 1800; // fréquence de coupure au plus ouvert
  notes.forEach((m, k) => {
    const f0 = hz(m);
    for (let o = 0; o < 5; o++) {
      const cents = (o - 2) * 6 + alea() * 2;
      const f = f0 * 2 ** (cents / 1200);
      const pan = ((o % 2 === 0 ? -1 : 1) * 0.5 + (k - (notes.length - 1) / 2) * 0.15) * (e.largeur ?? 1);
      const filtre = new PasseBas();
      let ph = (alea() + 1) / 2;
      const vibPh = alea() * Math.PI;
      for (let i = 0; i < longueur; i++) {
        const t = i / FE;
        const env = t < attaque ? Math.sin((t / attaque) * Math.PI / 2) ** 2 : t < duree ? 1 : Math.exp(-(t - duree) / (relache / 3));
        const vib = 1 + (Math.min(1, Math.max(0, (t - 0.5) / 1.5))) * 0.0035 * Math.sin(2 * Math.PI * 5.1 * t + vibPh);
        const dt = (f * vib) / FE;
        ph += dt; if (ph >= 1) ph -= 1;
        // Dent de scie adoucie par PolyBLEP.
        let x = 2 * ph - 1;
        if (ph < dt) { const u = ph / dt; x -= u + u - u * u - 1; } else if (ph > 1 - dt) { const u = (ph - 1) / dt; x -= u * u + u + u + 1; }
        const fc = 250 + (ouverture - 250) * Math.min(1, env * 1.1) * (e.brillance ?? 1);
        const y = filtre.traiter(x, fc, 0.6);
        p.ajouter(debut + i, (0.11 * v / notes.length ** 0.5) * env * queue(i, longueur) * y, pan);
      }
    }
  });
}

/** Le verre : des partiels inharmoniques (un verre frappé, ou une cloche douce), longue tenue. */
function verre(p: Piste, e: Evenement, alea: () => number): void {
  const f0 = hz(midi(e.note ?? 'C6')), v = e.force ?? 0.4;
  const debut = Math.round(e.t * FE);
  const PARTIELS: [number, number, number][] = [[1, 1, 3.2], [2.32, 0.45, 2.1], [4.25, 0.22, 1.2], [6.63, 0.1, 0.7], [9.38, 0.05, 0.4]];
  for (const [r, a, tau] of PARTIELS) {
    const longueur = Math.min(Math.round(5 * tau * FE), p.n - debut);
    const w = 2 * Math.PI * f0 * r / FE;
    if (f0 * r > 15000) continue;
    const ph = alea() * Math.PI;
    let c = Math.cos(ph), s = Math.sin(ph);
    const cw = Math.cos(w), sw = Math.sin(w);
    for (let i = 0; i < longueur; i++) {
      const t = i / FE;
      const env = Math.min(1, i / (0.002 * FE)) * Math.exp(-t / tau) * queue(i, longueur);
      p.ajouter(debut + i, 0.22 * v * a * env * s, (e.pan ?? 0.25));
      const c2 = c * cw - s * sw; s = s * cw + c * sw; c = c2;
    }
  }
}

/** Le battement : un coup grave, comme un cœur ou une timbale feutrée (sinus qui descend, très court). */
function battement(p: Piste, e: Evenement): void {
  const v = e.force ?? 0.5, debut = Math.round(e.t * FE);
  const f1 = e.haut ?? 92, f2 = e.bas ?? 46;
  let ph = 0;
  for (let i = 0; i < 0.6 * FE; i++) {
    const t = i / FE;
    const f = f2 + (f1 - f2) * Math.exp(-t / 0.045);
    ph += 2 * Math.PI * f / FE;
    const env = Math.min(1, i / (0.004 * FE)) * Math.exp(-t / 0.16);
    p.ajouter(debut + i, 0.55 * v * env * Math.sin(ph), 0);
  }
}

/** Le souffle : un bruit filtré qui monte (ou descend), pour la tension avant un moment fort. */
function souffle(p: Piste, e: Evenement, alea: () => number): void {
  const v = e.force ?? 0.3, debut = Math.round(e.t * FE), duree = e.duree ?? 2;
  const de = e.depuis ?? 300, a = e.vers ?? 4000;
  const fg = new PasseBas(), fd = new PasseBas();
  const longueur = Math.min(Math.round((duree + 0.15) * FE), p.n - debut);
  for (let i = 0; i < longueur; i++) {
    const t = i / FE, k = Math.min(1, t / duree);
    const fc = de * (a / de) ** k;
    // Crescendo, puis coupure nette (ou presque) à la fin : le silence qui suit est le moment.
    const env = (k ** 2) * (t > duree ? Math.exp(-(t - duree) / 0.02) : 1);
    const ng = fg.traiter(alea(), fc, 0.9), nd = fd.traiter(alea(), fc, 0.9);
    const ig = debut + i;
    if (ig < p.n) { p.g[ig] = (p.g[ig] as number) + 0.25 * v * env * ng; p.d[ig] = (p.d[ig] as number) + 0.25 * v * env * nd; }
  }
}

/** Une basse tenue, ronde : un sinus et son octave, attaque et relâche douces. */
function basse(p: Piste, e: Evenement): void {
  const f0 = hz(midi(e.note ?? 'C2')), v = e.force ?? 0.4, duree = e.duree ?? 4;
  const attaque = e.attaque ?? 0.6, relache = e.relache ?? 1.5;
  const debut = Math.round(e.t * FE), longueur = Math.min(Math.round((duree + 2 * relache) * FE), p.n - debut);
  let ph = 0;
  for (let i = 0; i < longueur; i++) {
    const t = i / FE;
    const env = t < attaque ? (t / attaque) ** 2 : t < duree ? 1 : Math.exp(-(t - duree) / (relache / 3));
    ph += 2 * Math.PI * f0 / FE;
    p.ajouter(debut + i, 0.22 * v * env * queue(i, longueur) * (0.7 * Math.sin(ph) + 0.5 * Math.sin(2 * ph) + 0.18 * Math.sin(3 * ph)), 0);
  }
}

const INSTRUMENTS = { piano, cordes, verre, battement, souffle, basse } as const;
export type Instrument = keyof typeof INSTRUMENTS;

// --- La réverbération ----------------------------------------------------------------------------------------------
/** Une réverbération de salle (Freeverb de Jezar : huit filtres en peigne et quatre passe-tout par côté). */
function reverberation(entreeG: Float32Array, entreeD: Float32Array, salle = 0.86, amorti = 0.35): [Float32Array, Float32Array] {
  const echelle = FE / 44100;
  const PEIGNES = [1116, 1188, 1277, 1356, 1422, 1491, 1557, 1617], PASSE = [556, 441, 341, 225], ECART = 23;
  const cote = (entree: Float32Array, decalage: number): Float32Array => {
    const n = entree.length, sortie = new Float32Array(n);
    const peignes = PEIGNES.map((l) => ({ b: new Float32Array(Math.round((l + decalage) * echelle)), i: 0, f: 0 }));
    const passes = PASSE.map((l) => ({ b: new Float32Array(Math.round((l + decalage) * echelle)), i: 0 }));
    for (let k = 0; k < n; k++) {
      const x = (entree[k] as number) * 0.015;
      let y = 0;
      for (const c of peignes) {
        const o = c.b[c.i] as number;
        c.f = o * (1 - amorti) + c.f * amorti;
        c.b[c.i] = x + c.f * salle;
        c.i = (c.i + 1) % c.b.length;
        y += o;
      }
      for (const a of passes) {
        const o = a.b[a.i] as number;
        a.b[a.i] = y + o * 0.5;
        a.i = (a.i + 1) % a.b.length;
        y = o - y;
      }
      sortie[k] = y;
    }
    return sortie;
  };
  return [cote(entreeG, 0), cote(entreeD, ECART)];
}

// --- Le rendu ------------------------------------------------------------------------------------------------------
export function rendre(partition: readonly Evenement[], duree: number): Piste {
  const n = Math.round(duree * FE);
  const seche = new Piste(n), envoi = new Piste(n);
  const alea = hasard(20261222);
  for (const e of partition) {
    const vers = new Piste(n);
    INSTRUMENTS[e.instrument](vers, e, alea);
    const gain = dB(e.gain ?? 0), r = e.reverb ?? 0.35;
    for (let i = 0; i < n; i++) {
      const g = vers.g[i] as number, d = vers.d[i] as number;
      if (g === 0 && d === 0) continue;
      seche.g[i] = (seche.g[i] as number) + g * gain; seche.d[i] = (seche.d[i] as number) + d * gain;
      envoi.g[i] = (envoi.g[i] as number) + g * gain * r; envoi.d[i] = (envoi.d[i] as number) + d * gain * r;
    }
  }
  const [rg, rd] = reverberation(envoi.g, envoi.d);
  const sortie = new Piste(n);
  // Filtre coupe-bas à 30 Hz (rien sous le grave utile), puis un écrêtage doux de sécurité.
  let xg = 0, yg = 0, xd = 0, yd = 0;
  const R = Math.exp(-2 * Math.PI * 30 / FE);
  for (let i = 0; i < n; i++) {
    const g = (seche.g[i] as number) + (rg[i] as number), d = (seche.d[i] as number) + (rd[i] as number);
    yg = g - xg + R * yg; xg = g; yd = d - xd + R * yd; xd = d;
    // Fondu de fin : 1,5 s.
    const fin = Math.min(1, (n - i) / (1.5 * FE));
    sortie.g[i] = Math.tanh(yg * 0.9) * fin; sortie.d[i] = Math.tanh(yd * 0.9) * fin;
  }
  return sortie;
}

/** Un WAV stéréo en flottants 32 bits. */
export function wav(p: Piste): Buffer {
  const n = p.n, octets = n * 8, b = Buffer.alloc(44 + octets);
  b.write('RIFF', 0); b.writeUInt32LE(36 + octets, 4); b.write('WAVE', 8);
  b.write('fmt ', 12); b.writeUInt32LE(16, 16); b.writeUInt16LE(3, 20); b.writeUInt16LE(2, 22);
  b.writeUInt32LE(FE, 24); b.writeUInt32LE(FE * 8, 28); b.writeUInt16LE(8, 32); b.writeUInt16LE(32, 34);
  b.write('data', 36); b.writeUInt32LE(octets, 40);
  for (let i = 0; i < n; i++) { b.writeFloatLE(p.g[i] as number, 44 + i * 8); b.writeFloatLE(p.d[i] as number, 48 + i * 8); }
  return b;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  const sortie = resolve(args[0] ?? 'musique.wav');
  const opt = (k: string): number | undefined => { const i = args.indexOf(`--${k}`); return i >= 0 ? Number(args[i + 1]) : undefined; };
  const duree = opt('fin') ?? Math.max(...PARTITION.map((e) => e.t + (e.duree ?? 2) + 4));
  const debut = Date.now();
  const p = rendre(PARTITION, duree);
  writeFileSync(sortie, wav(p));
  process.stdout.write(`musique écrite : ${sortie} (${duree.toFixed(2)} s, ${Math.round((Date.now() - debut) / 1000)} s de calcul)\n`);
}

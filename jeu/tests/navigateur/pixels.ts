// Les couleurs rendues d'une page, lues dans une capture de Chromium, et leur contraste (formule de WCAG 2.2) : le
// dessin des curseurs (24 décembre 2026 ; curseurs.test.ts). Un lecteur de PNG réduit à ce que Chromium écrit : 8 bits
// par canal, RGB ou RGBA, sans entrelacement ; les cinq filtres de lignes. Aucune dépendance de plus.

import { inflateSync } from 'node:zlib';

export type ImagePng = { largeur: number; hauteur: number; canaux: 3 | 4; octets: Uint8Array };
export type Couleur = readonly [number, number, number];

export function lirePng(png: Buffer): ImagePng {
  if (png.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a') throw new Error('pas un PNG');
  let largeur = 0;
  let hauteur = 0;
  let canaux: 3 | 4 = 3;
  const idat: Buffer[] = [];
  for (let i = 8; i < png.length;) {
    const n = png.readUInt32BE(i);
    const type = png.subarray(i + 4, i + 8).toString('latin1');
    const d = png.subarray(i + 8, i + 8 + n);
    if (type === 'IHDR') {
      largeur = d.readUInt32BE(0);
      hauteur = d.readUInt32BE(4);
      const [profondeur, sorte, , , entrelace] = [d[8], d[9], d[10], d[11], d[12]];
      if (profondeur !== 8 || (sorte !== 2 && sorte !== 6) || entrelace !== 0) throw new Error('PNG d’une forme non lue');
      canaux = sorte === 6 ? 4 : 3;
    } else if (type === 'IDAT') idat.push(d);
    else if (type === 'IEND') break;
    i += 12 + n;
  }
  const brut = inflateSync(Buffer.concat(idat));
  const ligne = largeur * canaux;
  const octets = new Uint8Array(ligne * hauteur);
  for (let y = 0; y < hauteur; y++) {
    const filtre = brut[y * (ligne + 1)];
    for (let x = 0; x < ligne; x++) {
      const v = brut[y * (ligne + 1) + 1 + x] ?? 0;
      const a = x >= canaux ? octets[y * ligne + x - canaux] ?? 0 : 0;
      const b = y > 0 ? octets[(y - 1) * ligne + x] ?? 0 : 0;
      const c = x >= canaux && y > 0 ? octets[(y - 1) * ligne + x - canaux] ?? 0 : 0;
      let p = 0;
      if (filtre === 1) p = a;
      else if (filtre === 2) p = b;
      else if (filtre === 3) p = (a + b) >> 1;
      else if (filtre === 4) {
        const q = a + b - c;
        const pa = Math.abs(q - a);
        const pb = Math.abs(q - b);
        const pc = Math.abs(q - c);
        p = pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
      }
      octets[y * ligne + x] = (v + p) & 0xff;
    }
  }
  return { largeur, hauteur, canaux, octets };
}

/** La couleur d'un pixel (en pixels de l'image). */
export function pixel(im: ImagePng, x: number, y: number): Couleur {
  const i = (Math.round(y) * im.largeur + Math.round(x)) * im.canaux;
  return [im.octets[i] ?? 0, im.octets[i + 1] ?? 0, im.octets[i + 2] ?? 0];
}

/** La luminance relative de WCAG 2.2. */
export function luminance([r, g, b]: Couleur): number {
  const l = (c: number) => {
    const s = c / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * l(r) + 0.7152 * l(g) + 0.0722 * l(b);
}

/** Le contraste de WCAG 2.2, de 1 à 21. */
export function contraste(a: Couleur, b: Couleur): number {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p) as [number, number];
  return (x + 0.05) / (y + 0.05);
}

export const hex = ([r, g, b]: Couleur) => `#${[r, g, b].map((c) => c.toString(16).padStart(2, '0')).join('').toUpperCase()}`;

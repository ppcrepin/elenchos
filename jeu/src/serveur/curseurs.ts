// Un curseur du moteur tel qu'il part au téléphone (CONTRAT.md, `CurseurAffiche`) : ses valeurs en millièmes entiers.
// Sorti de routes/entree.ts à la revue du lot 4 (constat 8) : routes/cercles.ts et routes/proche.ts le lisent ici, sans
// que cercles.ts et entree.ts s'importent l'un l'autre. routes/entree.ts le réexporte pour ses lecteurs d'avant.

import type { CodeTension, CurseurAffiche } from '../contrat.ts';
import type { Fraction } from '../regles/fraction.ts';
import type { Curseur } from '../regles/types.ts';

/** Une valeur de 0 à 1 en millièmes entiers (`Millieme`), arrondie au plus proche, la moitié vers le haut : deux
 *  curseurs égaux sont égaux octet pour octet (P-27 a). */
export function milliemes(f: Fraction): number {
  if (f.d <= 0n) throw new RangeError('fraction');
  const q = (f.n * 2000n + f.d) / (2n * f.d);
  const n = Number(q);
  return Math.max(0, Math.min(1000, n));
}

/** Un curseur du moteur tel qu'il se dessine (`CurseurAffiche`). */
export function curseurAffiche(tension: CodeTension, c: Curseur): CurseurAffiche {
  return { tension, net: c.net, centre: milliemes(c.c), largeur: milliemes(c.l) };
}

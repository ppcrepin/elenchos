// Les chemins des captures de l'App Store (outils/captures-app-store.ts) : les deux gardes de l'outil, sur des chemins
// réels (Front-end, 26 décembre 2026 ; revue de code docs/etape-6/rapports/captures-jeu-complet-revue-de-code.md,
// constats 1 et 3).
// - La garde du lot : un fichier de textes n'est jamais lu sous jeu/textes/, ni celui de cet arbre, ni celui d'un autre
//   (D-070, point 2). Elle compare les chemins réels, liens symboliques résolus, et refuse tout chemin réel qui contient
//   un segment « jeu/textes », quelle qu'en soit la casse. Ce qu'elle ne peut pas voir : un lien dur ou une copie. L'un
//   et l'autre donnent au texte un second nom, ailleurs, que rien dans le chemin ne relie au lot. Contre eux, seule la
//   règle tient : ne passer à --textes que le fichier donné par Contenu.
// - La garde des options : le dossier des options n'est ni dans le dossier des captures, qui part tel quel chez Apple,
//   ni autour de lui ; ni dans le dossier du dépôt (docs/etape-6/sortie/captures/), ni autour, pour cet arbre ; dans
//   un autre arbre, seulement jamais dedans (le dossier des options peut alors être autour de lui).
// - La garde du dépôt : des captures aux textes inventés ne s'écrivent pas dans le dossier du dépôt, celui que le porteur
//   envoie chez Apple (fiche-app-store-technique.md) ; tests/socle/legendes-app-store.test.ts le vérifie aussi.
// Le dossier du dépôt est celui de cet arbre, et tout chemin réel qui passe par docs/etape-6/sortie/captures, quelle
// qu'en soit la casse : celui d'un autre arbre aussi (seconde revue de code,
// docs/etape-6/rapports/captures-jeu-complet-revue-de-code-2.md, constat A).
// Aucune de ces fonctions n'ouvre un fichier : elles ne lisent que les noms (realpathSync), dossier par dossier depuis la
// racine. La garde du lot s'arrête au dossier du lot, sans rien regarder dedans.

import { realpathSync } from 'node:fs';
import { isAbsolute, join, parse, relative, resolve, sep } from 'node:path';

/** Le chemin réel de `p`, liens symboliques résolus, un dossier après l'autre depuis la racine (les « .. » se lisent
 *  sur le chemin écrit, avant). Ce qui n'existe pas encore est ajouté tel quel. `arret` : dès qu'un début du chemin réel
 *  y répond, la suite est ajoutée sans être regardée. */
export function cheminReel(p: string, arret: (reel: string) => boolean = () => false): string {
  const absolu = resolve(p);
  const { root } = parse(absolu);
  const parties = absolu.slice(root.length).split(sep).filter((x) => x !== '');
  let reel = root;
  for (const [i, x] of parties.entries()) {
    if (arret(reel)) return join(reel, ...parties.slice(i));
    const suivant = join(reel, x);
    try {
      reel = realpathSync(suivant);
    } catch {
      return join(suivant, ...parties.slice(i + 1));
    }
  }
  return reel;
}

/** `b` est `a` ou se trouve dedans ; sur des chemins déjà réels. */
export function dedans(a: string, b: string): boolean {
  const r = relative(a, b);
  return !(r === '..' || r.startsWith(`..${sep}`) || isAbsolute(r));
}

/** Un segment « jeu/textes » dans un chemin, quelle qu'en soit la casse : le lot du jeu, dans n'importe quel arbre. */
const SEGMENT_DU_LOT = /(^|[\\/])jeu[\\/]textes([\\/]|$)/i;

/** Le lot du jeu de cet arbre. */
export const LOT = join(import.meta.dirname, '..', 'textes');

/** Un chemin réel dans un lot du jeu : celui de cet arbre, ou tout chemin qui passe par jeu/textes. */
const dansUnLot = (reel: string) => dedans(cheminReel(LOT), reel) || SEGMENT_DU_LOT.test(reel);

/** Le chemin réel de `fichier`, et s'il est dans un lot du jeu. Rien n'est regardé sous le lot : la résolution s'arrête
 *  au dossier du lot. */
export function examinerLeFichier(fichier: string): { reel: string; dansUnLot: boolean } {
  const reel = cheminReel(fichier, dansUnLot);
  return { reel, dansUnLot: dansUnLot(reel) };
}

/** Vrai si `fichier` est sous un lot du jeu. */
export const estDansUnLot = (fichier: string): boolean => examinerLeFichier(fichier).dansUnLot;

/** Le dossier des captures du dépôt, celles que le porteur envoie chez Apple. */
export const DOSSIER_DU_DEPOT = join(import.meta.dirname, '..', '..', 'docs', 'etape-6', 'sortie', 'captures');

/** Un segment « docs/etape-6/sortie/captures », quelle qu'en soit la casse : le dossier du dépôt, dans n'importe quel
 *  arbre. */
const SEGMENT_DU_DEPOT = /(^|[\\/])docs[\\/]etape-6[\\/]sortie[\\/]captures([\\/]|$)/i;

/** `a` et `b` se touchent : l'un est l'autre, ou dans l'autre ; sur des chemins réels. */
const touche = (a: string, b: string) => dedans(a, b) || dedans(b, a);

/** Vrai si `dossier` est le dossier des captures du dépôt, ou dedans : celui de cet arbre, ou tout chemin réel qui passe
 *  par docs/etape-6/sortie/captures. */
export function estLeDossierDuDepot(dossier: string): boolean {
  const reel = cheminReel(dossier);
  return dedans(cheminReel(DOSSIER_DU_DEPOT), reel) || SEGMENT_DU_DEPOT.test(reel);
}

/** Refuse des captures aux textes inventés dans le dossier du dépôt. */
export function verifierLaSortie(captures: string, inventes: boolean): void {
  if (inventes && estLeDossierDuDepot(captures)) {
    throw new Error(`sortie : ${cheminReel(captures)} est le dossier du dépôt, envoyé chez Apple ; des textes inventés n'y vont pas (--textes)`);
  }
}

/** Refuse un dossier d'options qui toucherait le dossier des captures ou celui du dépôt : l'un ou l'autre part tel quel
 *  chez Apple. */
export function verifierLeDossierDesOptions(captures: string, options: string): void {
  const c = cheminReel(captures);
  const o = cheminReel(options);
  if (touche(c, o)) {
    throw new Error(`--options : ${o} touche le dossier des captures (${c}), qui part tel quel chez Apple ; un dossier à part`);
  }
  if (touche(cheminReel(DOSSIER_DU_DEPOT), o) || SEGMENT_DU_DEPOT.test(o)) {
    throw new Error(`--options : ${o} touche le dossier du dépôt (docs/etape-6/sortie/captures/), qui part tel quel chez Apple ; un dossier à part`);
  }
}

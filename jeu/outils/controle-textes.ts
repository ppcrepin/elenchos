// Le contrôle des fichiers de textes (jeu/textes/FORMAT.md, partie 7 ; étape 2, travail 2-1), en ligne de commande et
// dans le contrôle du code (`npm run controle`, outils/controle.ts). Les contrôles eux-mêmes sont dans
// src/serveur/controles-textes.ts : le serveur les rejoue à l'import, avec C30 à C32.
//
// Ce que l'outil écrit : des verdicts, des numéros de contrôle, des identifiants de texte (« T12 ») et des endroits
// (« raisons[2].texte »), jamais une valeur du fichier (ni titre, ni ligne, ni raison, ni nom, ni vote). Avec
// `--comptes`, il n'écrit que des nombres : combien de textes, combien de constats par contrôle.
//
// Usage :
//   node outils/controle-textes.ts [fichier …] [--premier-jour AAAA-MM-JJ] [--confirmations fichier]
//                                  [--organes fichier] [--comptes] [--lancement]
// Sans fichier : `textes/exemple.json`, et le vrai lot s'il est là (`textes/a-ne-pas-ouvrir/lot-test.json`).
// Les confirmations de Contenu sont lues à côté de chaque lot (`confirmations.json`), sauf `--confirmations`.
// `--organes` : la copie réduite de l'open data (controles-textes.ts, `Organes`) pour C15 et C22.
// `--lancement` (D-075) : contrôle chaque lot comme s'il portait `"lancement": true` (FORMAT.md, partie 2), sans
// toucher au fichier : Contenu voit, avant la mise sous scellés, ce que donnerait le lot de lancement.
//
// Ce qui fait échouer : un exemple qui ne passe pas les contrôles d'un texte ; un lot `final` qui ne passe pas tous
// les siens. Un lot `provisoire` est seulement décrit : il n'est jamais mis en ligne (C31), et Contenu y travaille
// encore ; le bloquer arrêterait toute mise en ligne du serveur et toute fabrication de l'application.

import { existsSync, readFileSync } from 'node:fs';
import { dirname, isAbsolute, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  comptesDuVerdict, controlerFichierTextes, controlerLot, estBloquant, ligneDuConstat, lireConfirmations, lireOrganes, type Organes,
} from '../src/serveur/controles-textes.ts';
import { LOT_EN_LIGNE, LOT_LOCAL, NOM_CONFIRMATIONS, RACINE_DU_JEU } from '../src/serveur/textes.ts';

export type OptionsOutil = {
  readonly fichiers?: readonly string[];
  readonly premierJour?: string | null;
  readonly confirmations?: string | null;
  readonly organes?: string | null;
  /** Vrai : rien que des nombres. */
  readonly comptes?: boolean;
  /** Vrai : chaque lot est contrôlé comme un lot de lancement (`lot.lancement`), le fichier restant tel quel. */
  readonly lancement?: boolean;
};

export type ResultatOutil = { readonly problemes: string[]; readonly lignes: string[] };

const chemin = (f: string) => (isAbsolute(f) ? f : join(RACINE_DU_JEU, f));

/** `--lancement` : le lot lu, avec `lot.lancement` mis à vrai en mémoire. Un fichier illisible garde son verdict. */
function commeLancement(octets: Buffer, options: Parameters<typeof controlerLot>[1]) {
  const lu = controlerFichierTextes(octets, options);
  if (lu.lot === null) return lu;
  const brut = JSON.parse(octets.toString('utf8')) as { lot?: unknown };
  if (brut.lot === null || typeof brut.lot !== 'object' || Array.isArray(brut.lot)) return lu;
  return controlerLot({ ...brut, lot: { ...brut.lot, lancement: true } }, options);
}

/** Contrôle chaque fichier ; rend les problèmes (ce qui fait échouer) et les lignes du résumé. */
export function controlerLesTextes(o: OptionsOutil = {}): ResultatOutil {
  const fichiers = o.fichiers && o.fichiers.length > 0 ? o.fichiers.map(chemin)
    : [chemin(LOT_LOCAL), ...(existsSync(chemin(LOT_EN_LIGNE)) ? [chemin(LOT_EN_LIGNE)] : [])];
  const problemes: string[] = [];
  const lignes: string[] = [];
  let organes: Organes | null = null;
  if (o.organes) {
    organes = existsSync(chemin(o.organes)) ? lireOrganes(readFileSync(chemin(o.organes))) : null;
    if (organes === null) problemes.push('textes : copie de l’open data illisible (--organes)');
  }
  for (const f of fichiers) {
    const rel = relative(RACINE_DU_JEU, f);
    const nom = rel === '' || rel.startsWith('..') ? f : rel;
    if (!existsSync(f)) { problemes.push(`textes, ${nom} : fichier introuvable`); continue; }
    const fConf = o.confirmations ? chemin(o.confirmations) : join(dirname(f), NOM_CONFIRMATIONS);
    const confirmations = existsSync(fConf) ? lireConfirmations(readFileSync(fConf)) : new Set<string>();
    if (confirmations === null) problemes.push(`textes, ${nom} : confirmations illisibles`);
    const options = { confirmations: confirmations ?? new Set<string>(), premierJour: o.premierJour ?? null, organes };
    const v = o.lancement ? commeLancement(readFileSync(f), options) : controlerFichierTextes(readFileSync(f), options);
    const etat = v.lot === null ? 'illisible' : v.lot.lot.exemple ? 'exemple' : v.lot.lot.etat;
    const bloquants = v.constats.filter(estBloquant);
    const { textes, parControle } = comptesDuVerdict(v);
    lignes.push(`Textes, ${nom} (${etat}${o.lancement ? ', comme lot de lancement' : ''}) : ${textes} textes, ${v.ok ? 'OK' : `ÉCHEC, ${bloquants.length} constats bloquants`}.`);
    for (const [ctrl, n] of [...parControle].sort((a, b) => Number(a[0].slice(1)) - Number(b[0].slice(1)))) {
      const morceaux = [n.bloquants && `${n.bloquants} bloquants`, n.aConfirmer && `${n.aConfirmer} à confirmer`,
        n.confirmes && `${n.confirmes} confirmés`, n.notes && `${n.notes} notes`].filter(Boolean);
      lignes.push(`  ${ctrl} : ${morceaux.join(', ')}`);
    }
    if (!o.comptes) for (const x of v.constats) lignes.push(`    ${ligneDuConstat(x)}`);
    const exigeant = v.lot === null || v.lot.lot.exemple || v.lot.lot.etat === 'final';
    if (!v.ok && exigeant) {
      problemes.push(o.comptes ? `textes, ${nom} : ${bloquants.length} constats bloquants`
        : `textes, ${nom} :\n    ${bloquants.map(ligneDuConstat).join('\n    ')}`);
    }
    if (!v.ok && !exigeant) lignes.push('  Lot provisoire : sans effet sur le contrôle du code (un lot provisoire ne part jamais en ligne, C31).');
  }
  return { problemes, lignes };
}

if (process.argv[1] !== undefined && fileURLToPath(import.meta.url) === process.argv[1]) {
  const args = process.argv.slice(2);
  const valeur = (nom: string): string | null => { const i = args.indexOf(nom); return i >= 0 ? (args[i + 1] ?? null) : null; };
  const avecValeur = new Set(['--premier-jour', '--confirmations', '--organes']);
  const fichiers = args.filter((a, i) => !a.startsWith('--') && !avecValeur.has(args[i - 1] ?? ''));
  const r = controlerLesTextes({
    fichiers, premierJour: valeur('--premier-jour'), confirmations: valeur('--confirmations'), organes: valeur('--organes'),
    comptes: args.includes('--comptes'), lancement: args.includes('--lancement'),
  });
  process.stdout.write(r.lignes.join('\n') + '\n');
  if (r.problemes.length > 0) {
    process.stdout.write('Contrôle des textes : ÉCHEC\n- ' + r.problemes.join('\n- ') + '\n');
    process.exit(1);
  }
  process.stdout.write('Contrôle des textes : OK\n');
}

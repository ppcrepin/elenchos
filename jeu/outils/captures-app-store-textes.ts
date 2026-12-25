// Les textes que montrent les captures de l'App Store (outils/captures-app-store.ts), et la place où poser les vrais
// (Front-end, 26 décembre 2026 ; docs/etape-6/chemin-app-store.md, partie 5, ligne 13 ; fiche des textes,
// docs/etape-6/sortie/fiche-app-store-textes.md, partie 2).
//
// Par défaut, des textes inventés (TEXTES_INVENTES, ci-dessous) : ces captures-là ne partent pas chez Apple. Les
// captures 1 à 3 montrent un titre, ses trois lignes ou ses raisons sous « Un vrai texte de l'Assemblée nationale » ;
// l'App Store exige des métadonnées exactes (règle 2.3.7 d'Apple).
//
// Les vrais textes viennent de Contenu, vus par Juridique (aucun mot qui penche : docs/etape-6/sortie/juridique.md,
// partie 6), mot pour mot, dans un fichier JSON passé à l'outil :
//   node outils/captures-app-store.ts <dossier> --textes <fichier.json>
// Ce fichier a la forme de `TextesDesCaptures`, sans `inventes`. Exemple, au format attendu (les valeurs sont celles
// des textes inventés) :
//   {
//     "origine": "Contenu, le …, vus par Juridique le … : jours 1 et 2 du jeu",
//     "duJour": { "titre": "…", "lignes": ["…", "…", "…"], "raisons": ["…", "…", "…", "…"] },
//     "reponseDuJour": { "position": 4, "raison": 1 },
//     "hier": { "titre": "…", "lignes": ["…", "…", "…"], "raisons": ["…", "…", "…", "…"] },
//     "reponsesHier": [{ "position": 4, "raison": 1 }, { "position": 2, "raison": 2 }, { "position": 3 }],
//     "surpriseDeLaSemaine": "…"
//   }
// Seulement des textes déjà révélés, jamais un texte du lot avant sa révélation (D-070, point 2 ; D-037) : l'outil
// refuse un fichier rangé sous jeu/textes/, et ne lit rien d'autre que le fichier qu'on lui donne.

import { readFileSync } from 'node:fs';
import { isAbsolute, join, relative, resolve, sep } from 'node:path';
import type { Lignes, Position, RangRaison } from '../src/contrat.ts';

/** Un texte tel que les captures le montrent : son titre, ses trois lignes, ses quatre raisons dans l'ordre de leur
 *  rang (1 à 4), comme l'écran Répondre les sert. */
export type TexteMontre = {
  readonly titre: string;
  readonly lignes: Lignes;
  readonly raisons: readonly [string, string, string, string];
};

/** Une réponse d'un proche, sur Deviner et à la révélation : sa position, et le rang de sa raison. */
export type ReponseMontree = { readonly position: Position; readonly raison: RangRaison };

export type TextesDesCaptures = {
  /** Vrai pour les textes inventés : l'outil le dit à chaque fois, et ces captures ne partent pas chez Apple. */
  readonly inventes: boolean;
  /** D'où ils viennent : écrit avec les écrans bruts (<dossier>/ecrans/origine-des-textes.txt), pour la vérification
   *  du jour de l'envoi. */
  readonly origine: string;
  /** Capture 1 (Répondre) : le texte du jour. D'après la fiche : celui du deuxième jour du jeu. */
  readonly duJour: TexteMontre;
  /** La réponse du joueur au texte du jour, posée sur les écrans de l'avis et de la raison (la capture 1 sur l'un
   *  d'eux, ou les captures en option) : une position, et le rang d'une raison qui va avec. */
  readonly reponseDuJour: ReponseMontree;
  /** Captures 2 et 3 (Deviner, puis la révélation de 18h) : le texte d'hier. D'après la fiche : celui du premier jour,
   *  avec ses vraies raisons. */
  readonly hier: TexteMontre;
  /** Les trois réponses de la manche, dans l'ordre des cartes : deux avec leur raison, puis la carte « qui et
   *  pourquoi », dont la raison reste cachée (règle 9, D-038). Une raison doit aller avec sa position (une raison
   *  contre ne va pas avec « Favorable ») : Contenu les choisit avec le texte. */
  readonly reponsesHier: readonly [ReponseMontree, ReponseMontree, { readonly position: Position }];
  /** Pour la capture en option Le Cercle seulement : le titre de la surprise de la semaine, un texte déjà révélé. */
  readonly surpriseDeLaSemaine: string;
};

export const TEXTES_INVENTES: TextesDesCaptures = {
  inventes: true,
  origine: 'inventés (captures-app-store-textes.ts) : ces captures ne partent pas chez Apple',
  duJour: {
    titre: 'Des places pour les vélos dans les trains',
    lignes: [
      'Chaque train régional neuf aurait au moins huit places pour les vélos.',
      'Les régions paieraient l’aménagement des rames.',
      'La règle vaudrait pour les trains commandés dès 2028.',
    ],
    raisons: [
      'Le vélo puis le train, c’est le trajet le moins polluant.',
      'Aux heures de pointe, les places assises manquent déjà.',
      'Chaque région connaît mieux ses lignes que l’État.',
      'Sans place prévue, on laisse son vélo à la maison.',
    ],
  },
  hier: {
    titre: 'Une heure de sport en plus au collège',
    lignes: [
      'Les collégiens auraient cinq heures de sport par semaine au lieu de quatre.',
      'Les heures viendraient du temps d’étude du soir.',
      'Les collèges sans gymnase seraient aidés pour louer une salle.',
    ],
    raisons: [
      'Bouger chaque jour aide aussi à mieux apprendre.',
      'Les journées des collégiens sont déjà trop longues.',
      'Le sport se pratique surtout dans les clubs.',
      'Chaque collège devrait choisir selon ses moyens.',
    ],
  },
  reponseDuJour: { position: 4, raison: 1 },
  reponsesHier: [{ position: 4, raison: 1 }, { position: 2, raison: 2 }, { position: 3 }],
  surpriseDeLaSemaine: 'La semaine de quatre jours à l’école',
};

/** Le lot du jeu : l'outil n'y lit jamais rien. */
const LOT = join(import.meta.dirname, '..', 'textes');

const estTexte = (x: unknown): x is string => typeof x === 'string' && x.trim().length > 0;
const estListe = (x: unknown, n: number): x is string[] => Array.isArray(x) && x.length === n && x.every(estTexte);
const estPosition = (x: unknown): x is Position => Number.isInteger(x) && (x as number) >= 1 && (x as number) <= 5;
const estRang = (x: unknown): x is RangRaison => Number.isInteger(x) && (x as number) >= 1 && (x as number) <= 4;

/** Les défauts d'un fichier de textes ; vide s'il convient. */
export function defautsDesTextes(x: unknown): string[] {
  const d: string[] = [];
  if (typeof x !== 'object' || x === null) return ['le fichier n’est pas un objet JSON'];
  const o = x as Record<string, unknown>;
  if ('inventes' in o) d.push('« inventes » ne se met pas dans le fichier : il est faux pour tout fichier donné');
  if (!estTexte(o.origine)) d.push('« origine » manque : qui a donné ces textes, et qui les a vus');
  for (const cle of ['duJour', 'hier'] as const) {
    const t = o[cle] as Record<string, unknown> | undefined;
    if (typeof t !== 'object' || t === null) { d.push(`« ${cle} » manque`); continue; }
    if (!estTexte(t.titre)) d.push(`${cle}.titre manque`);
    if (!estListe(t.lignes, 3)) d.push(`${cle}.lignes : trois lignes, ni plus ni moins`);
    if (!estListe(t.raisons, 4)) d.push(`${cle}.raisons : quatre raisons, dans l’ordre de leur rang`);
    else if (new Set(t.raisons).size < 4) d.push(`${cle}.raisons : deux raisons identiques`);
  }
  const j = o.reponseDuJour as Record<string, unknown> | undefined;
  if (!estPosition(j?.position) || !estRang(j?.raison)) d.push('« reponseDuJour » : une position de 1 à 5 et un rang de raison de 1 à 4');
  const r = o.reponsesHier;
  if (!Array.isArray(r) || r.length !== 3) d.push('« reponsesHier » : trois réponses, la dernière sans raison');
  else {
    const [a, b, c] = r as Record<string, unknown>[];
    for (const [i, x] of [a, b, c].entries()) if (!estPosition(x?.position)) d.push(`reponsesHier[${i}].position : de 1 à 5`);
    for (const [i, x] of [a, b].entries()) if (!estRang(x?.raison)) d.push(`reponsesHier[${i}].raison : un rang de 1 à 4`);
    if (c !== undefined && 'raison' in c) d.push('reponsesHier[2] : la carte « qui et pourquoi » n’a pas de raison visible');
    if (estRang(a?.raison) && a?.raison === b?.raison) d.push('reponsesHier : les deux premières réponses ont la même raison');
  }
  if (!estTexte(o.surpriseDeLaSemaine)) d.push('« surpriseDeLaSemaine » manque');
  return d;
}

/** Les textes des captures : ceux du fichier donné, vérifiés, ou les textes inventés. */
export function lireLesTextes(fichier: string | undefined): TextesDesCaptures {
  if (fichier === undefined) return TEXTES_INVENTES;
  const chemin = resolve(fichier);
  const r = relative(LOT, chemin);
  if (r === '' || (r !== '..' && !r.startsWith(`..${sep}`) && !isAbsolute(r))) {
    throw new Error(`textes : ${chemin} est sous jeu/textes/, le lot du jeu ; l'outil n'y lit rien (D-070, point 2)`);
  }
  let x: unknown;
  try {
    x = JSON.parse(readFileSync(chemin, 'utf8'));
  } catch (e) {
    throw new Error(`textes : ${chemin} illisible (${e instanceof Error ? e.message : String(e)})`);
  }
  const d = defautsDesTextes(x);
  if (d.length > 0) throw new Error(`textes : ${chemin} : ${d.join(' ; ')}`);
  return { ...(x as Omit<TextesDesCaptures, 'inventes'>), inventes: false };
}

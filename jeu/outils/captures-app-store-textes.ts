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
// des textes inventés ; recopiés, ils sont refusés) :
//   {
//     "origine": "Contenu, le …, vus par Juridique le … : jours 1 et 2 du jeu",
//     "duJour": { "titre": "…", "lignes": ["…", "…", "…"], "raisons": ["…", "…", "…", "…"] },
//     "reponseDuJour": { "position": 4, "raison": 1 },
//     "hier": { "titre": "…", "lignes": ["…", "…", "…"], "raisons": ["…", "…", "…", "…"] },
//     "reponsesHier": [{ "position": 4, "raison": 1 }, { "position": 2, "raison": 2 }, { "position": 3 }],
//     "surpriseDeLaSemaine": "…"
//   }
// Un seul texte peut tenir les trois places (les vraies captures, d'après Juridique : docs/etape-6/rapports/
// captures-vrai-texte-juridique.md, partie 2) : « duJour » et « hier » sont alors le même, écrit deux fois à
// l'identique, et l'outil suit la vie de ce texte (le jeudi on y répond, le vendredi on le devine, à 18h il est révélé).
// Seulement des textes déjà révélés, jamais un texte du lot avant sa révélation (D-070, point 2 ; D-037). L'outil ne
// lit que le fichier qu'on lui donne, et le refuse si son chemin réel passe par un lot du jeu (jeu/textes/, dans cet
// arbre ou dans un autre, quelle qu'en soit la casse, liens symboliques résolus : captures-app-store-chemins.ts). Un lien
// dur ou une copie d'un fichier du lot, eux, ne se voient pas dans le chemin : la garde ne les arrête pas.
//
// Avec les écrans bruts, l'outil écrit ORIGINE (origine-des-textes.txt) : d'où viennent les textes, et une ligne
// « Inventés : oui » ou « Inventés : non ». Pour que « non » ne dise pas seulement « venus d'un fichier », la
// vérification refuse un fichier dont l'origine contient « EN ATTENTE », et un fichier qui reprend le titre d'un texte
// inventé (seconde revue de code, docs/etape-6/rapports/captures-jeu-complet-revue-de-code-2.md, constat B). tests/socle/legendes-app-store.test.ts échoue si le dossier du dépôt
// (docs/etape-6/sortie/captures/) porte des captures aux textes inventés.

import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import type { Lignes, Position, RangRaison } from '../src/contrat.ts';
import { examinerLeFichier } from './captures-app-store-chemins.ts';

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
  /** Capture 1 (Répondre) : le texte du jour. Le même que `hier` pour un seul texte aux trois places. */
  readonly duJour: TexteMontre;
  /** La réponse du joueur au texte du jour, posée sur les écrans de l'avis et de la raison (la capture 1 sur l'un
   *  d'eux, ou les captures en option) : une position, et le rang d'une raison qui va avec. */
  readonly reponseDuJour: ReponseMontree;
  /** Captures 2 et 3 (Deviner, puis la révélation de 18h) : le texte d'hier, avec ses vraies raisons. Le même que
   *  `duJour` pour un seul texte aux trois places. */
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

/** Le fichier d'origine des textes, dans le sous-dossier des écrans bruts. */
export const ORIGINE = 'origine-des-textes.txt';

/** Ce qu'écrit le fichier d'origine. */
export function texteDOrigine(t: TextesDesCaptures): string {
  return `Textes de ces captures : ${t.origine}\nInventés : ${t.inventes ? 'oui' : 'non'}\n`;
}

/** Vrai si le fichier d'origine dit des textes inventés. */
export const ditInventes = (contenu: string): boolean => /^Inventés : oui$/m.test(contenu);

const estObjet = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);
const estTexte = (x: unknown): x is string => typeof x === 'string' && x.trim().length > 0;
const estListe = (x: unknown, n: number): x is string[] => Array.isArray(x) && x.length === n && x.every(estTexte);
const estPosition = (x: unknown): x is Position => Number.isInteger(x) && (x as number) >= 1 && (x as number) <= 5;
const estRang = (x: unknown): x is RangRaison => Number.isInteger(x) && (x as number) >= 1 && (x as number) <= 4;

/** Un titre, pour le comparer : sans espaces autour, apostrophes droites, en minuscules. */
const cleDuTitre = (t: string) => t.trim().replace(/[’‘]/g, "'").toLowerCase();
/** Les titres des textes inventés, qu'un fichier ne reprend pas. */
const TITRES_INVENTES = new Set([TEXTES_INVENTES.duJour.titre, TEXTES_INVENTES.hier.titre, TEXTES_INVENTES.surpriseDeLaSemaine].map(cleDuTitre));

/** Les défauts d'un fichier de textes ; vide s'il convient. */
export function defautsDesTextes(x: unknown): string[] {
  const d: string[] = [];
  if (!estObjet(x)) return ['le fichier n’est pas un objet JSON'];
  const o = x;
  if ('inventes' in o) d.push('« inventes » ne se met pas dans le fichier : il est faux pour tout fichier donné');
  if (!estTexte(o.origine)) d.push('« origine » manque : qui a donné ces textes, et qui les a vus');
  else if (/en attente/i.test(o.origine)) d.push('« origine » dit « EN ATTENTE » : ces textes ne sont pas encore donnés ni vus');
  for (const cle of ['duJour', 'hier'] as const) {
    const t = o[cle];
    if (!estObjet(t)) { d.push(`« ${cle} » manque, ou n’est pas un objet`); continue; }
    if (!estTexte(t.titre)) d.push(`${cle}.titre manque`);
    if (!estListe(t.lignes, 3)) d.push(`${cle}.lignes : trois lignes, ni plus ni moins`);
    if (!estListe(t.raisons, 4)) d.push(`${cle}.raisons : quatre raisons, dans l’ordre de leur rang`);
    else if (new Set(t.raisons).size < 4) d.push(`${cle}.raisons : deux raisons identiques`);
  }
  if (estObjet(o.duJour) && estObjet(o.hier) && o.duJour.titre === o.hier.titre && !isDeepStrictEqual(o.duJour, o.hier)) {
    d.push('duJour et hier : le même titre, mais pas le même texte ; un seul texte aux trois places s’écrit deux fois à l’identique');
  }
  const j = o.reponseDuJour;
  if (!estObjet(j) || !estPosition(j.position) || !estRang(j.raison)) {
    d.push('« reponseDuJour » : un objet, avec une position de 1 à 5 et un rang de raison de 1 à 4');
  }
  const r = o.reponsesHier;
  if (!Array.isArray(r) || r.length !== 3) d.push('« reponsesHier » : trois réponses, la dernière sans raison');
  else if (!r.every(estObjet)) {
    for (const [i, x] of r.entries()) if (!estObjet(x)) d.push(`reponsesHier[${i}] n’est pas un objet`);
  } else {
    const [a, b, c] = r as [Record<string, unknown>, Record<string, unknown>, Record<string, unknown>];
    for (const [i, x] of [a, b, c].entries()) if (!estPosition(x.position)) d.push(`reponsesHier[${i}].position : de 1 à 5`);
    for (const [i, x] of [a, b].entries()) if (!estRang(x.raison)) d.push(`reponsesHier[${i}].raison : un rang de 1 à 4`);
    if ('raison' in c) d.push('reponsesHier[2] : la carte « qui et pourquoi » n’a pas de raison visible');
    if (estRang(a.raison) && a.raison === b.raison) d.push('reponsesHier : les deux premières réponses ont la même raison');
  }
  if (!estTexte(o.surpriseDeLaSemaine)) d.push('« surpriseDeLaSemaine » manque');
  const titres = [estObjet(o.duJour) ? o.duJour.titre : undefined, estObjet(o.hier) ? o.hier.titre : undefined, o.surpriseDeLaSemaine];
  for (const t of new Set(titres.filter(estTexte))) {
    if (TITRES_INVENTES.has(cleDuTitre(t))) d.push(`« ${t} » est le titre d’un texte inventé : un vrai texte, déjà révélé, va dans le fichier`);
  }
  return d;
}

/** Les textes des captures : ceux du fichier donné, vérifiés, ou les textes inventés. */
export function lireLesTextes(fichier: string | undefined): TextesDesCaptures {
  if (fichier === undefined) return TEXTES_INVENTES;
  // Le chemin réel, liens symboliques résolus : c'est lui qu'on vérifie, puis lui qu'on lit.
  const { reel: chemin, dansUnLot } = examinerLeFichier(fichier);
  if (dansUnLot) {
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

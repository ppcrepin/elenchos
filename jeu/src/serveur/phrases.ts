// Les phrases faites par le serveur qui servent à plusieurs écrans (étape 2, travail 2-0 ; CONTRAT.md, 1.6 ;
// jeu/textes/FORMAT.md, partie 3). Une seule source pour chaque phrase : le défi (1.6, travail 2-2), la révélation
// (2.7d, 2.7e, travail 2-7), la fiche d'un texte (5.4), l'historique et les titres passés (étape 3) les prennent ici.
// Le serveur les rend déjà typographiées : l'application les affiche telles quelles.
//
// Ce qu'il y a ici :
// - `typographier` : la typographie d'affichage du second essai (simulation.md, §7.8, règles 1 à 6), portée telle
//   quelle (le code seulement) : apostrophe courbe, espaces insécables et fines. Elle ne change que des espaces
//   ordinaires : l'appliquer deux fois ne change rien. L'interface a la même (`public/typo.js`) pour ses mots fixes ;
//   un test vérifie que les deux rendent la même chose ;
// - `de` : « de Hugo », « d'Inès » (élision devant une voyelle seulement, comme les maquettes : « de Hugo ») ;
// - le vote (E4) : « Texte adopté. » et sa ligne datée, avec le lieu et l'étape (« Le 9 octobre 2024, à l'Assemblée
//   nationale. Le Sénat devait encore voter. ») ; les voix ne figurent pas (E4 reste ouvert) ;
// - les auteurs (E5) : « Proposé par …, députée, Groupe Exemple. », « Ta raison, « … », était l'argument de …, … » ;
//   un député de la fiche (« Nadia Ferrand, Groupe Exemple ») ;
// - les dates écrites : le jour en mots (« jeudi »), « 9 octobre 2024 », « Jeudi 3 avril », « révélé jeudi »,
//   « révélé vendredi à 18h », « Le vote et les auteurs : vendredi à 18h », « Semaine du 26 mai »,
//   « Pour commencer · 4 mars ».
// Les mots des gabarits sont ceux des maquettes finales (D-014) et des conventions du second essai pour le vote
// (simulation.md, §7.10), reprises par `produit.md` (« Le vote », « Les auteurs »). Aucun texte d'un lot n'est ici.
//
// Une date passée ici est un jour civil « AAAA-MM-JJ » ; un jour de jeu porte le nom du jour où il finit (CONTRAT.md,
// partie 3). Exemple : le texte du jour de jeu du jeudi 3 avril se révèle le vendredi 4 avril à 18h.

import type { AuteurDuTexte, Elu, RaisonDuTexte, VoteAffiche, VoteDuTexte } from '../contrat.ts';
import { ajouterJours, jourDeDateISO } from './horloge.ts';
import { civilDepuisJours, jourSemaine } from '../regles/heure.ts';

// --- La typographie d'affichage --------------------------------------------------------------------------------

const NBSP = '\u00a0';
const FINE = '\u202f';
export const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'] as const;
/** 0 = lundi … 6 = dimanche, comme le moteur (`jourSemaine`, src/regles/heure.ts). */
export const JOURS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as const;

const estChiffre = (c: string | undefined): boolean => c !== undefined && c >= '0' && c <= '9';

/** Règle 4 : les espaces de « {chiffre} h {deux chiffres} », jugées sur la chaîne de départ. */
function espacesHeure(c: string[]): number[] {
  const marques: number[] = [];
  for (let i = 0; i + 5 < c.length; i++) {
    if (estChiffre(c[i]) && c[i + 1] === ' ' && c[i + 2] === 'h' && c[i + 3] === ' ' && estChiffre(c[i + 4]) && estChiffre(c[i + 5])
      && (i + 6 === c.length || !estChiffre(c[i + 6]))) marques.push(i + 1, i + 3);
  }
  return marques;
}

/** Les longueurs possibles d'un jour qui commence en i (« 1er », ou 1 à 31 sans zéro devant). */
function joursEn(c: string[], i: number): number[] {
  if (i > 0 && estChiffre(c[i - 1])) return [];
  const l: number[] = [];
  if (c[i] === '1' && c[i + 1] === 'e' && c[i + 2] === 'r') l.push(3);
  const x = c[i];
  if (x !== undefined && x >= '1' && x <= '9') {
    l.push(1);
    if (estChiffre(c[i + 1]) && (x === '1' || x === '2' || (x === '3' && (c[i + 1] === '0' || c[i + 1] === '1')))) l.push(2);
  }
  return l;
}

/** Règle 5 : les espaces de « {j} {mois} {aaaa} », jugées sur la chaîne de départ. */
function espacesDate(c: string[]): number[] {
  const marques: number[] = [];
  for (let i = 0; i < c.length; i++) {
    for (const lj of joursEn(c, i)) {
      const a = i + lj;
      if (c[a] !== ' ') continue;
      for (const mois of MOIS) {
        if (c.slice(a + 1, a + 1 + mois.length).join('') !== mois) continue;
        const b = a + 1 + mois.length;
        if (c[b] !== ' ') continue;
        let annee = true;
        for (let d = b + 1; d < b + 5; d++) if (!(d < c.length && estChiffre(c[d]))) annee = false;
        if (!annee || (b + 5 < c.length && estChiffre(c[b + 5]))) continue;
        marques.push(a, b);
      }
    }
  }
  return marques;
}

/** La typographie d'affichage (simulation.md, §7.8, règles 1 à 6, dans cet ordre) : 1. apostrophe courbe ; 2. espace
 *  fine insécable avant « ? », « ! », « ; » ; 3. espace insécable avant « : », « » », « · » et après « « », « ← » ;
 *  4. « 2 h 14 » ; 5. « 9 octobre 2024 » ; 6. après un chiffre (fine avant une tranche de trois chiffres ou « % »).
 *  Chaque règle ne change que des espaces ordinaires (U+0020) : appliquée deux fois, elle ne change rien. */
export function typographier(s: string): string {
  const c = Array.from(s.split("'").join('’'));
  for (let i = 0; i < c.length; i++) {
    if (c[i] === ' ' && (c[i + 1] === '?' || c[i + 1] === '!' || c[i + 1] === ';')) c[i] = FINE;
  }
  for (let i = 0; i < c.length; i++) {
    if (c[i] !== ' ') continue;
    const apres = c[i + 1] ?? '';
    const avant = i > 0 ? (c[i - 1] ?? '') : '';
    if (apres === ':' || apres === '»' || apres === '·' || avant === '«' || avant === '←') c[i] = NBSP;
  }
  for (const j of espacesHeure(c)) if (c[j] === ' ') c[j] = NBSP;
  for (const j of espacesDate(c)) if (c[j] === ' ') c[j] = NBSP;
  for (let i = 1; i < c.length; i++) {
    if (c[i] !== ' ' || !estChiffre(c[i - 1])) continue;
    const tranche = i + 3 < c.length && estChiffre(c[i + 1]) && estChiffre(c[i + 2]) && estChiffre(c[i + 3])
      && (i + 4 === c.length || !estChiffre(c[i + 4]));
    c[i] = tranche || c[i + 1] === '%' ? FINE : NBSP;
  }
  return c.join('');
}

// --- Les élisions ------------------------------------------------------------------------------------------------

const VOYELLE = /^[aeiouyàâäéèêëîïôöùûüÿæœ]/i;

/** « de Hugo », « d'Inès » (typographie simple : `typographier` pose l'apostrophe courbe). L'élision ne se fait que
 *  devant une voyelle, jamais devant un h (les maquettes écrivent « de Hugo »). */
export function de(nom: string): string {
  return VOYELLE.test(nom) ? `d'${nom}` : `de ${nom}`;
}

/** Une raison dans une phrase : entre guillemets, sans son point final ; « ? » et « ! » restent. */
export function raisonDansPhrase(texte: string): string {
  return `« ${texte.endsWith('.') ? texte.slice(0, -1) : texte} »`;
}

// --- Les dates écrites -------------------------------------------------------------------------------------------

function civil(dateISO: string): { annee: number; mois: number; jour: number; jourSemaine: number } {
  const z = jourDeDateISO(dateISO);
  const c = civilDepuisJours(z);
  return { annee: c.annee, mois: c.mois, jour: c.jour, jourSemaine: jourSemaine(z) };
}
const jourEcrit = (j: number): string => (j === 1 ? '1er' : String(j));
const majuscule = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);

/** « jeudi ». */
export function jourEnMots(dateISO: string): string {
  return JOURS[civil(dateISO).jourSemaine] as string;
}

/** « 9 octobre 2024 », « 1er mars 2025 ». */
export function dateLongue(dateISO: string): string {
  const d = civil(dateISO);
  return `${jourEcrit(d.jour)} ${MOIS[d.mois - 1] as string} ${d.annee}`;
}

/** « 3 avril ». */
export function dateCourte(dateISO: string): string {
  const d = civil(dateISO);
  return `${jourEcrit(d.jour)} ${MOIS[d.mois - 1] as string}`;
}

/** L'en-tête d'un texte du jour dans l'historique (5.3) : « Jeudi 3 avril », le nom de son jour de jeu. */
export function jourDuTexte(jourDeJeu: string): string {
  return typographier(majuscule(`${jourEnMots(jourDeJeu)} ${dateCourte(jourDeJeu)}`));
}

/** Les textes d'entrée dans l'historique (E6) : « Pour commencer · 4 mars », le jour civil de la réponse. */
export function pourCommencer(dateISO: string): string {
  return typographier(`Pour commencer · ${dateCourte(dateISO)}`);
}

/** Le jour civil où se révèle le texte d'un jour de jeu : le lendemain, à 18h (lecture A, D-010 ; CONTRAT.md, partie 3). */
export function jourDeRevelation(jourDeJeu: string): string {
  return ajouterJours(jourDeJeu, 1);
}

/** La fiche après 18h (5.4) : « révélé jeudi ». */
export function reveleLe(jourDeJeu: string): string {
  return typographier(`révélé ${jourEnMots(jourDeRevelation(jourDeJeu))}`);
}

/** L'historique (5.3) : « révélé vendredi à 18h ». */
export function reveleA18h(jourDeJeu: string): string {
  return typographier(`révélé ${jourEnMots(jourDeRevelation(jourDeJeu))} à 18h`);
}

/** La fiche avant 18h (5.4) : « Le vote et les auteurs : vendredi à 18h ». */
export function voteEtAuteursA(jourDeJeu: string): string {
  return typographier(`Le vote et les auteurs : ${jourEnMots(jourDeRevelation(jourDeJeu))} à 18h`);
}

/** Les titres passés et Mes titres (5.5, 5.2) : « Semaine du 26 mai », nommée par son lundi ; `dimanche` est le jour qui
 *  la clôt (`semaine` en base, règle 12). */
export function semaineDu(dimanche: string): string {
  return typographier(`Semaine du ${dateCourte(ajouterJours(dimanche, -6))}`);
}

// --- Le vote (E4) -----------------------------------------------------------------------------------------------

const ISSUE = { adopte: 'Texte adopté.', rejete: 'Texte rejeté.' } as const;
const ETAPE = { navette: 'Le Sénat devait encore voter.', definitif: "C'était le vote définitif du Parlement.", aucune: '' } as const;
const OBJET = {
  texte: '',
  article: "C'était un article d'un texte plus long.",
  amendement: "C'était un amendement, une modification d'un texte en discussion.",
  motion: '',
  resolution: "C'était une résolution, un texte qui invite le Gouvernement à agir, sans l'y obliger.",
} as const;
const ETAPE_TEXTE = { navette: 'Le Sénat devait encore voter ce texte.', definitif: '', aucune: '' } as const;
const SUITE = { texte_tombe: "Avec lui, l'Assemblée a rejeté le texte entier.", texte_retire: 'Le jour même, le texte entier a été retiré.' } as const;

const joindre = (morceaux: readonly string[]): string => morceaux.filter((x) => x !== '').join(' ');

/** Où le vote a eu lieu, dit après la date, pour tout vote (D-180 point 2 ; voie B de Juridique,
 *  docs/etape-6/rapports/ligne-datee-18h-juridique.md, partie 1). Une phrase fixe, sans champ du lot : elle n'est exacte
 *  que parce que le contrôle C7 (controles-textes.ts, `lienDuScrutin`) refuse, au chargement, tout texte dont le lien
 *  n'est pas un scrutin de l'Assemblée. Le jour où C7 admet une autre source (D-142 point 3), cette ligne doit suivre la
 *  source du vote (voie C) ; tests/socle/phrases-sans-base.test.ts casse avant. */
const LIEU_DU_VOTE = "à l'Assemblée nationale";

/** Le vote, à la révélation (2.7d), à l'entrée (1.6) et sur la fiche (5.4), jamais avant 18h. Exemples : « Texte
 *  adopté. » / « Le 9 octobre 2024, à l'Assemblée nationale. Le Sénat devait encore voter. » ; une motion : « Texte
 *  rejeté. » / « Le 3 juin 2025, à l'Assemblée nationale, avant même l'examen de ses articles. » ; un amendement : « …
 *  C'était un amendement, une modification d'un texte en discussion. » */
export function voteAffiche(v: VoteDuTexte): VoteAffiche {
  const date = dateLongue(v.date);
  let ligne: string;
  if (v.objet === 'motion') ligne = `Le ${date}, ${LIEU_DU_VOTE}, avant même l'examen de ses articles.`;
  else if (v.objet === 'texte') ligne = joindre([`Le ${date}, ${LIEU_DU_VOTE}.`, ETAPE[v.etape]]);
  else ligne = joindre([`Le ${date}, ${LIEU_DU_VOTE}.`, OBJET[v.objet], ETAPE_TEXTE[v.etape], v.suite === null ? '' : SUITE[v.suite]]);
  return { titre: typographier(ISSUE[v.issue]), ligne: typographier(ligne) };
}

// --- Les auteurs (E5) ---------------------------------------------------------------------------------------------

const mandat = (type: 'depute' | 'senateur', feminin: boolean): string =>
  type === 'senateur' ? (feminin ? 'sénatrice' : 'sénateur') : (feminin ? 'députée' : 'député');

/** « {mandat}, {groupe} », ou « {mandat} sans groupe » pour un député non inscrit. */
function mandatEtGroupe(type: 'depute' | 'senateur', e: Elu): string {
  return e.groupe === null ? `${mandat(type, e.feminin)} sans groupe` : `${mandat(type, e.feminin)}, ${e.groupe}`;
}

/** « Proposé par Sophie Marchal, députée, Groupe Exemple. » ; « Proposé par le Gouvernement. » ; « Proposé par la
 *  commission des affaires sociales. » (1.6, 2.7e, 5.4). */
export function proposePar(a: AuteurDuTexte): string {
  if (a.type === 'gouvernement') return typographier('Proposé par le Gouvernement.');
  if (a.type === 'commission') return typographier(`Proposé par la ${a.libelle}.`);
  return typographier(`Proposé par ${a.nom}, ${mandatEtGroupe(a.type, a)}.`);
}

/** « Ta raison, « Les élèves apprennent mieux sans écran », était l'argument de Julien Barre, député, Groupe Exemple. »
 *  (1.6, 2.7e) ; null si le joueur a choisi « aucune ». */
export function taRaison(r: RaisonDuTexte | null): string | null {
  if (r === null) return null;
  const qui = r.depute.elision === "d'" ? `d'${r.depute.nom}` : `de ${r.depute.nom}`;
  return typographier(`Ta raison, ${raisonDansPhrase(r.texte)}, était l'argument ${qui}, ${mandatEtGroupe('depute', r.depute)}.`);
}

/** Le député d'une raison, sur la fiche (5.4) : « Nadia Ferrand, Groupe Exemple », ou « …, sans groupe ». */
export function deputeDeLaFiche(e: Elu): string {
  return typographier(`${e.nom}, ${e.groupe ?? 'sans groupe'}`);
}

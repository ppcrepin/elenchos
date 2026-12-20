// Le portrait pendant le test de huit semaines (Game design, 20 décembre 2026). Rapport :
// docs/etape-6/rapports/portrait-huit-semaines.md.
//
// La question. Le lot du test compte 3 textes d'entrée et 56 textes du jour (D-062 : huit semaines), répartis presque à
// parts égales entre les huit tensions (contrôle C24). Combien de joueurs voient au moins un curseur net (règle 17 :
// W ≥ 8) à 4, 6 et 8 semaines ? Qui remplit la barre « Ton portrait se dessine » (règle 18 : 60 réponses) ? Et que
// changeraient quelques remèdes (lot déséquilibré, textes d'entrée déplacés, seuil abaissé) ?
//
// La méthode.
// - Le vrai moteur : chaque réponse passe par `classer`, `ajouter` et `curseur` (src/regles/portrait.ts), avec les
//   réglages de src/regles/constantes.ts ; seul le seuil change dans les variantes qui le disent. Pour les premiers
//   joueurs de chaque série, tout est recalculé par `portrait`, `unCurseurNet`, `pasDeCote` et `barre` : le moindre écart
//   arrête le script.
// - Le lot n'est connu que par ses comptes : textes du jour par tension et par sens, tension des textes d'entrée (table
//   des cases du 20 décembre 2026). Aucun texte n'est lu. L'ordre des jours est tiré pour chaque joueur parmi les ordres
//   qui tiennent ces comptes, sans jamais la même tension deux jours de suite (C24) : les chiffres à 8 semaines n'en
//   dépendent pas (tous les textes sont passés), ceux à 4 et 6 semaines un peu.
// - Les raisons (D-034 ; FORMAT.md, contrôle C13) : deux « pour », deux « contre » ; un texte sur deux (réglable) a, de
//   chaque côté, une raison attendue et une inattendue, croisée (l'autre valeur) ou pratique (hors tension), à parts
//   égales ; les autres textes n'ont que des raisons attendues. La structure est tirée pour chaque joueur.
// - Les joueurs inventés ont une position cachée par tension, de 0 (première valeur) à 1 (seconde). Pour chaque texte,
//   leur position du jour est cette position plus un bruit, lue sur cinq niveaux (la bande du milieu donne Neutre).
//   Leur raison : « aucune » selon le profil ; sinon une raison de leur côté (l'inattendue selon le profil, quand elle
//   existe), parfois une raison de l'autre côté. Cinq profils, plus bas (PROFILS).
// - Deux participations : « assidu » répond aux 56 textes du jour ; « réaliste » répond chaque jour avec la
//   probabilité de son rythme (95, 85, 70 ou 50 % des jours, pour 35, 30, 20 et 15 % des joueurs, comme
//   docs/etape-6/regles.md, section 5). Un « régulier » répond au moins 5 jours sur 7 sur la période. L'entrée : trois
//   réponses, le jour 0.
// - La série « regles.md » refait les cercles simulés qui ont fixé le seuil 8 (regles.md, section 5 : tensions tirées
//   au hasard chaque jour, sens alterné par tension, douze et treize semaines), pour vérifier que ces joueurs inventés
//   redonnent ses chiffres avant de les mettre sur le lot du test.
//
// Relançable : la même graine redonne exactement les mêmes chiffres (chaque joueur a son propre tirage, déduit de la
// graine et de son rang par SHA-256, quel que soit l'ordre de calcul).
//
// Usage (depuis jeu/) :
//   node outils/simuler-portrait.ts [--joueurs 4000] [--graine portrait-huit-semaines] [--inattendus 0.5]
//                                   [--table textes/a-ne-pas-ouvrir/table.md]
// --table relit les comptes du lot dans la table des cases (seulement les colonnes Tension et Sens des lignes d'entrée
// et des jours ; rien d'autre n'est lu ni affiché). Sans --table, les comptes du 20 décembre 2026, écrits plus bas.

import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { PORTRAIT, REGLES, type ReglagesPortrait } from '../src/regles/constantes.ts';
import { F, Fraction } from '../src/regles/fraction.ts';
import { ajouter, barre, classer, cote, curseur, pasDeCote, portrait, SOMMES_VIDES, unCurseurNet } from '../src/regles/portrait.ts';
import { ORDRE_TENSIONS } from '../src/regles/tensions.ts';
import type { ChoixRaison, Classe, CodeTension, Niveau, Pole, PoleRaison, RaisonDuTexte, ReponseDatee, ReponseMoteur, Sommes, TexteMoteur } from '../src/regles/types.ts';

// ---------------------------------------------------------------------------------------------------------------------
// Le hasard : un générateur par clé (SHA-256 de la graine et de la clé, puis sfc32), pour qu'un joueur ne dépende que de
// la graine et de son rang.

type Alea = () => number;

function alea(cle: string): Alea {
  const h = createHash('sha256').update(cle, 'utf8').digest();
  let a = h.readUInt32LE(0);
  let b = h.readUInt32LE(4);
  let c = h.readUInt32LE(8);
  let d = h.readUInt32LE(12);
  const suivant = (): number => {
    const t = (((a + b) | 0) + d) | 0;
    d = (d + 1) | 0;
    a = b ^ (b >>> 9);
    b = (c + (c << 3)) | 0;
    c = (c << 21) | (c >>> 11);
    c = (c + t) | 0;
    return (t >>> 0) / 4294967296;
  };
  for (let i = 0; i < 12; i++) suivant();
  return suivant;
}

function gauss(r: Alea): number {
  const u = 1 - r();
  const v = r();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

function un<T>(r: Alea, liste: readonly T[]): T {
  const x = liste[Math.floor(r() * liste.length)];
  if (x === undefined) throw new Error('liste vide');
  return x;
}

function melanger<T>(r: Alea, liste: readonly T[]): T[] {
  const l = [...liste];
  for (let i = l.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    const x = l[i] as T;
    l[i] = l[j] as T;
    l[j] = x;
  }
  return l;
}

// ---------------------------------------------------------------------------------------------------------------------
// Les lots, par leurs comptes.

type Comptes = Readonly<Record<CodeTension, readonly [number, number]>>;

/** Comptes de la table des cases, 20 décembre 2026 : textes du jour par tension, [sens 0, sens 1] ; tensions des trois
 *  textes d'entrée. Seulement des comptes. */
const COMPTES_DU_20_DECEMBRE: { readonly jours: Comptes; readonly entree: readonly CodeTension[] } = {
  jours: { S: [4, 3], EM: [3, 3], SR: [4, 4], P: [3, 3], T: [3, 3], SO: [4, 4], EP: [4, 4], L: [4, 3] },
  entree: ['EM', 'P', 'SO'],
};

function comptes(liste: Partial<Record<CodeTension, readonly [number, number]>>): Comptes {
  return Object.fromEntries(ORDRE_TENSIONS.map((t) => [t, liste[t] ?? [0, 0]])) as unknown as Comptes;
}

function total(c: Comptes): number {
  return ORDRE_TENSIONS.reduce((s, t) => s + c[t][0] + c[t][1], 0);
}

/** Relit la table des cases : seulement les colonnes Tension et Sens des lignes « entree » et « jour ». */
function lireTable(chemin: string): { jours: Comptes; entree: CodeTension[] } {
  const jours = Object.fromEntries(ORDRE_TENSIONS.map((t) => [t, [0, 0]])) as unknown as Record<CodeTension, [number, number]>;
  const entree: CodeTension[] = [];
  for (const ligne of readFileSync(chemin, 'utf8').split('\n')) {
    const m = /^\|\s*(entree|jour)\s+\d+\s*\|\s*([A-Z]+)\s*\|\s*([01])\s*\|/.exec(ligne);
    if (!m) continue;
    const t = m[2] as CodeTension;
    if (!ORDRE_TENSIONS.includes(t)) throw new Error(`tension inconnue dans la table : ${t}`);
    if (m[1] === 'entree') entree.push(t);
    else jours[t][m[3] === '1' ? 1 : 0] += 1;
  }
  if (entree.length !== 3) throw new Error(`la table donne ${entree.length} textes d'entrée, et non 3`);
  return { jours, entree };
}

type Lot = {
  readonly cle: string;
  readonly nom: string;
  /** null : les tensions sont tirées au hasard chaque jour (regles.md, section 5). */
  readonly jours: Comptes | null;
  /** null : trois tensions différentes tirées au hasard. */
  readonly entree: readonly CodeTension[] | null;
  readonly duree: number;
  readonly reglages: ReglagesPortrait;
  /** Ce que la variante touche dans les décisions (affiché avec le tableau). */
  readonly touche: string;
};

type Case = { readonly tension: CodeTension; readonly sens: Pole };

/** Un ordre des jours qui tient les comptes, sans jamais la même tension deux jours de suite ; sens mêlés par tension. */
function calendrierDepuisComptes(c: Comptes, r: Alea): Case[] {
  const n = total(c);
  for (let essai = 0; essai < 10000; essai++) {
    const reste = Object.fromEntries(ORDRE_TENSIONS.map((t) => [t, c[t][0] + c[t][1]])) as Record<CodeTension, number>;
    const ordre: CodeTension[] = [];
    let precedente: CodeTension | null = null;
    let impasse = false;
    for (let i = 0; i < n; i++) {
      const restant = n - i;
      // Une tension qui garde plus de la moitié des jours restants doit passer maintenant, sinon l'ordre est impossible.
      const forcee = ORDRE_TENSIONS.find((t) => t !== precedente && reste[t] * 2 > restant);
      const possibles = forcee ? [forcee] : ORDRE_TENSIONS.filter((t) => t !== precedente && reste[t] > 0);
      const poids = possibles.reduce((s, t) => s + reste[t], 0);
      if (poids === 0) {
        impasse = true;
        break;
      }
      let x = r() * poids;
      let choisie = possibles[possibles.length - 1] as CodeTension;
      for (const t of possibles) {
        x -= reste[t];
        if (x < 0) {
          choisie = t;
          break;
        }
      }
      ordre.push(choisie);
      reste[choisie] -= 1;
      precedente = choisie;
    }
    if (impasse) continue;
    const sens = Object.fromEntries(
      ORDRE_TENSIONS.map((t) => [t, melanger(r, [...Array<Pole>(c[t][0]).fill(0), ...Array<Pole>(c[t][1]).fill(1)])]),
    ) as Record<CodeTension, Pole[]>;
    return ordre.map((t) => ({ tension: t, sens: sens[t].shift() as Pole }));
  }
  throw new Error('aucun ordre trouvé pour ces comptes');
}

/** Comme les cercles simulés de regles.md (section 5) : une tension tirée au hasard chaque jour, jamais deux jours de
 *  suite ; le sens alterne à chaque retour d'une même tension. */
function calendrierAuHasard(duree: number, r: Alea): Case[] {
  const prochainSens = Object.fromEntries(ORDRE_TENSIONS.map((t) => [t, (r() < 0.5 ? 0 : 1) as Pole])) as Record<CodeTension, Pole>;
  const sortie: Case[] = [];
  let precedente: CodeTension | null = null;
  for (let i = 0; i < duree; i++) {
    const t = un(r, ORDRE_TENSIONS.filter((x) => x !== precedente));
    sortie.push({ tension: t, sens: prochainSens[t] });
    prochainSens[t] = prochainSens[t] === 0 ? 1 : 0;
    precedente = t;
  }
  return sortie;
}

/** Les quatre raisons d'un texte (C13) : de chaque côté, une attendue ; et soit une seconde attendue, soit une
 *  inattendue (croisée ou pratique), des deux côtés à la fois. */
function raisonsDuTexte(sens: Pole, partInattendus: number, r: Alea): RaisonDuTexte[] {
  const autre: Pole = sens === 1 ? 0 : 1;
  const inattendus = r() < partInattendus;
  const inattenduPour: PoleRaison = r() < 0.5 ? autre : 'aucun';
  const inattenduContre: PoleRaison = r() < 0.5 ? sens : 'aucun';
  return [
    { rang: 1, cote: 'pour', pole: sens },
    { rang: 2, cote: 'pour', pole: inattendus ? inattenduPour : sens },
    { rang: 3, cote: 'contre', pole: autre },
    { rang: 4, cote: 'contre', pole: inattendus ? inattenduContre : autre },
  ];
}

// ---------------------------------------------------------------------------------------------------------------------
// Les joueurs inventés.

type Profil = {
  readonly cle: string;
  readonly nom: string;
  /** Sa position cachée sur une tension, de 0 (première valeur) à 1 (seconde), tirée une fois par tension. */
  readonly position: (r: Alea) => number;
  /** Écart type du bruit d'un texte à l'autre, sur l'axe. */
  readonly bruit: number;
  /** Largeur de la bande du milieu, lue Neutre. */
  readonly bandeNeutre: number;
  /** Part des réponses non neutres avec « aucune ». */
  readonly aucune: number;
  /** Part des réponses non neutres (hors « aucune ») dont la raison vient de l'autre côté. */
  readonly autreCote: number;
  /** Part des fois où il prend l'inattendue de son côté quand elle existe, tirée une fois par joueur. */
  readonly inattendu: (r: Alea) => number;
  /** Position et raison tirées au hasard, sans aucun profil. */
  readonly auHasard?: true;
};

/** Le joueur moyen des cercles simulés de regles.md, section 5 : un sur deux nuancé, qui prend l'inattendue une fois
 *  sur quatre ou sur deux quand elle existe. */
const nuanceMoyenne = (r: Alea): number => {
  const u = r();
  return u < 0.5 ? 0 : u < 0.75 ? 1 / 4 : 1 / 2;
};

const PROFILS: readonly Profil[] = [
  {
    cle: 'tranche', nom: 'Très tranché',
    position: (r) => (r() < 0.5 ? 0.15 * r() : 1 - 0.15 * r()),
    bruit: 0.15, bandeNeutre: 0.1, aucune: 0.03, autreCote: 0.02, inattendu: () => 0.05,
  },
  {
    cle: 'moyen', nom: 'Moyen (celui de regles.md)',
    position: (r) => r(),
    bruit: 0.2, bandeNeutre: 0.16, aucune: 0.1, autreCote: 0.04, inattendu: nuanceMoyenne,
  },
  {
    cle: 'modere', nom: 'Modéré',
    position: (r) => 0.3 + 0.4 * r(),
    bruit: 0.2, bandeNeutre: 0.2, aucune: 0.1, autreCote: 0.05, inattendu: () => 0.5,
  },
  {
    cle: 'aucune', nom: 'Souvent « aucune »',
    position: (r) => r(),
    bruit: 0.2, bandeNeutre: 0.16, aucune: 0.6, autreCote: 0.04, inattendu: nuanceMoyenne,
  },
  {
    cle: 'hasard', nom: 'Au hasard',
    position: () => 0.5, bruit: 0, bandeNeutre: 0, aucune: 0, autreCote: 0, inattendu: () => 0, auHasard: true,
  },
];

const CHOIX: readonly ChoixRaison[] = [1, 2, 3, 4, 'aucune'];

function niveauDepuis(v: number, bande: number): Niveau {
  if (v < 0.2) return 1;
  if (v < 0.5 - bande / 2) return 2;
  if (v <= 0.5 + bande / 2) return 3;
  if (v < 0.8) return 4;
  return 5;
}

function repondre(p: Profil, position: number, nuance: number, texte: TexteMoteur, r: Alea): ReponseMoteur {
  if (p.auHasard) return { niveau: (1 + Math.floor(r() * 5)) as Niveau, raison: un(r, CHOIX) };
  const x = Math.min(1, Math.max(0, position + p.bruit * gauss(r)));
  const niveau = niveauDepuis(texte.sens === 1 ? x : 1 - x, p.bandeNeutre);
  const c = cote(niveau);
  if (c === 0) return { niveau, raison: r() < p.aucune ? 'aucune' : un(r, [1, 2, 3, 4] as const) };
  if (r() < p.aucune) return { niveau, raison: 'aucune' };
  const monCote = c > 0 ? 'pour' : 'contre';
  if (r() < p.autreCote) return { niveau, raison: un(r, texte.raisons.filter((x2) => x2.cote !== monCote)).rang };
  const pi: Pole = c > 0 ? texte.sens : texte.sens === 1 ? 0 : 1;
  const miennes = texte.raisons.filter((x2) => x2.cote === monCote);
  const attendues = miennes.filter((x2) => x2.pole === pi);
  const inattendues = miennes.filter((x2) => x2.pole !== pi);
  if (inattendues.length > 0 && r() < nuance) return { niveau, raison: un(r, inattendues).rang };
  return { niveau, raison: un(r, attendues).rang };
}

// ---------------------------------------------------------------------------------------------------------------------
// Un joueur, du jour 0 (l'entrée) au dernier jour.

type Participation = 'assidu' | 'realiste';

const RYTHMES: readonly { readonly part: number; readonly rythme: number }[] = [
  { part: 0.35, rythme: 0.95 },
  { part: 0.3, rythme: 0.85 },
  { part: 0.2, rythme: 0.7 },
  { part: 0.15, rythme: 0.5 },
];

type Fiche = {
  readonly regulier: boolean;
  /** Nombre de curseurs nets à la fin de chaque jour de contrôle (dans Moi : toutes les réponses). */
  readonly nets: ReadonlyMap<number, number>;
  readonly reponses: ReadonlyMap<number, number>;
  readonly premierNet: { readonly jour: number; readonly reponses: number } | null;
  /** Curseurs nets au moment de la 60e réponse, ou null s'il n'y arrive pas. */
  readonly netsA60: number | null;
  readonly pasDeCote: number;
  readonly classes: Readonly<Record<Classe, number>>;
};

type Serie = {
  readonly lot: Lot;
  readonly profil: Profil;
  readonly participation: Participation;
  readonly joueurs: number;
  readonly graine: string;
  readonly partInattendus: number;
  readonly controles: readonly number[];
};

/** Combien de joueurs de chaque série sont recalculés par portrait(), unCurseurNet(), pasDeCote() et barre(). */
const JOUEURS_RECALCULES = 25;
let recalculs = 0;

function texteMoteur(id: string, c: Case, partInattendus: number, r: Alea): TexteMoteur {
  return { id, tension: c.tension, sens: c.sens, raisons: raisonsDuTexte(c.sens, partInattendus, r) };
}

function simulerJoueur(s: Serie, rang: number): Fiche {
  const r = alea(`${s.graine}|${s.lot.cle}|${s.profil.cle}|${s.participation}|${rang}`);
  const reglages = s.lot.reglages;
  const positions = Object.fromEntries(ORDRE_TENSIONS.map((t) => [t, s.profil.position(r)])) as Record<CodeTension, number>;
  const nuance = s.profil.inattendu(r);
  let rythme = 1;
  if (s.participation === 'realiste') {
    let u = r();
    rythme = (RYTHMES[RYTHMES.length - 1] as (typeof RYTHMES)[number]).rythme;
    for (const x of RYTHMES) {
      if (u < x.part) {
        rythme = x.rythme;
        break;
      }
      u -= x.part;
    }
  }
  const entree: Case[] = (s.lot.entree ?? melanger(r, ORDRE_TENSIONS).slice(0, 3)).map((t) => ({ tension: t, sens: (r() < 0.5 ? 0 : 1) as Pole }));
  const jours = s.lot.jours ? calendrierDepuisComptes(s.lot.jours, r) : calendrierAuHasard(s.lot.duree, r);
  if (jours.length < s.lot.duree) throw new Error(`le lot ${s.lot.cle} n'a que ${jours.length} jours`);

  const sommes = Object.fromEntries(ORDRE_TENSIONS.map((t) => [t, SOMMES_VIDES])) as Record<CodeTension, Sommes>;
  const classes: Record<Classe, number> = { arbitrage: 0, penchant: 0, tiraille: 0, neutre: 0 };
  const nets = new Map<number, number>();
  const reponsesAu = new Map<number, number>();
  const garde: ReponseDatee[] = [];
  const recalculer = rang < JOUEURS_RECALCULES;
  let n = 0;
  let netsCourants = 0;
  let premierNet: Fiche['premierNet'] = null;
  let netsA60: number | null = null;
  let pdc = 0;
  let joursRepondus = 0;

  const enregistrer = (texte: TexteMoteur, reponse: ReponseMoteur, jour: number, instant: number, estEntree: boolean): void => {
    const cl = classer(texte, reponse);
    classes[cl.classe] += 1;
    const avant = curseur(sommes[texte.tension], reglages);
    // Le Pas de Côté (règle 14), calculé ici sur le curseur d'avant ; recalculé par pasDeCote() pour les premiers joueurs.
    if (!estEntree && cl.classe === 'arbitrage' && avant.net && avant.c.moins(Fraction.DEMI).abs().supEgal(reglages.pasDeCoteEcart)) {
      if (avant.c.sup(Fraction.DEMI) ? cl.pole === 0 : cl.pole === 1) pdc += 1;
    }
    sommes[texte.tension] = ajouter(sommes[texte.tension], cl);
    n += 1;
    if (!avant.net && curseur(sommes[texte.tension], reglages).net) {
      netsCourants += 1;
      if (premierNet === null) premierNet = { jour, reponses: n };
    }
    if (n === REGLES.barreCrans) netsA60 = netsCourants;
    if (recalculer) garde.push({ texte, reponse, entree: estEntree, jour, instant });
  };

  entree.forEach((c, i) => {
    const texte = texteMoteur(`entree-${i}`, c, s.partInattendus, r);
    enregistrer(texte, repondre(s.profil, positions[c.tension], nuance, texte, r), 0, i, true);
  });
  for (let jour = 1; jour <= s.lot.duree; jour++) {
    const c = jours[jour - 1] as Case;
    const texte = texteMoteur(`jour-${jour}`, c, s.partInattendus, r);
    const repond = r() < rythme;
    const reponse = repondre(s.profil, positions[c.tension], nuance, texte, r);
    if (repond) {
      enregistrer(texte, reponse, jour, 1000 * jour, false);
      joursRepondus += 1;
    }
    if (s.controles.includes(jour)) {
      nets.set(jour, netsCourants);
      reponsesAu.set(jour, n);
    }
  }

  if (recalculer) {
    for (const jour of s.controles) {
      const vues = garde.filter((x) => x.jour <= jour);
      const p = portrait(vues, {}, reglages);
      const attendu = ORDRE_TENSIONS.filter((t) => p[t].net).length;
      if (attendu !== nets.get(jour) || unCurseurNet(p) !== attendu > 0 || barre(vues.length).crans !== Math.min(vues.length, REGLES.barreCrans)) {
        throw new Error(`écart avec le moteur : série ${s.lot.cle}/${s.profil.cle}, joueur ${rang}, jour ${jour}`);
      }
    }
    const pdcMoteur = garde.filter((x) => pasDeCote(garde, x, reglages)).length;
    if (pdcMoteur !== pdc) throw new Error(`écart sur Le Pas de Côté : série ${s.lot.cle}/${s.profil.cle}, joueur ${rang}`);
    recalculs += 1;
  }
  return { regulier: joursRepondus * 7 >= 5 * s.lot.duree, nets, reponses: reponsesAu, premierNet, netsA60, pasDeCote: pdc, classes };
}

function simuler(s: Serie): Fiche[] {
  return Array.from({ length: s.joueurs }, (_, i) => simulerJoueur(s, i));
}

// ---------------------------------------------------------------------------------------------------------------------
// Les comptes.

const pc = (x: number): string => `${Math.round(100 * x)} %`;
const part = (f: readonly Fiche[], test: (x: Fiche) => boolean): number => (f.length === 0 ? 0 : f.filter(test).length / f.length);

function quantile(valeurs: readonly number[], q: number): number {
  if (valeurs.length === 0) return Number.NaN;
  const v = [...valeurs].sort((a, b) => a - b);
  return v[Math.min(v.length - 1, Math.floor(q * v.length))] as number;
}

const semaine = (jour: number): number => Math.max(1, Math.ceil(jour / 7));
const netsAu = (f: Fiche, jour: number): number => f.nets.get(jour) ?? 0;

function melange(f: readonly Fiche[]): { texte: string; poids: number } {
  const somme: Record<Classe, number> = { arbitrage: 0, penchant: 0, tiraille: 0, neutre: 0 };
  for (const x of f) for (const k of Object.keys(somme) as Classe[]) somme[k] += x.classes[k];
  const tout = somme.arbitrage + somme.penchant + somme.tiraille + somme.neutre;
  const poids = (somme.arbitrage + somme.penchant / 2) / tout;
  return {
    texte: `${pc(somme.arbitrage / tout)} / ${pc(somme.penchant / tout)} / ${pc(somme.tiraille / tout)} / ${pc(somme.neutre / tout)}`,
    poids,
  };
}

function tableau(entetes: readonly string[], lignes: readonly (readonly string[])[]): string {
  return [`| ${entetes.join(' | ')} |`, `|${entetes.map(() => '---').join('|')}|`, ...lignes.map((l) => `| ${l.join(' | ')} |`)].join('\n');
}

// ---------------------------------------------------------------------------------------------------------------------
// Les séries.

function lireArguments(args: readonly string[]): { joueurs: number; graine: string; table: string | null; inattendus: number } {
  let joueurs = 4000;
  let graine = 'portrait-huit-semaines';
  let table: string | null = null;
  let inattendus = 0.5;
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    const v = args[i + 1];
    if (a === '--joueurs' && v) joueurs = Number.parseInt(v, 10);
    else if (a === '--graine' && v) graine = v;
    else if (a === '--table' && v) table = v;
    else if (a === '--inattendus' && v) inattendus = Number.parseFloat(v);
    else throw new Error(`argument inconnu : ${a ?? ''}`);
    i += 1;
  }
  if (!Number.isSafeInteger(joueurs) || joueurs < JOUEURS_RECALCULES) throw new Error(`--joueurs : au moins ${JOUEURS_RECALCULES}`);
  if (!(inattendus >= 0 && inattendus <= 1)) throw new Error('--inattendus : entre 0 et 1');
  return { joueurs, graine, table, inattendus };
}

function principal(args: readonly string[]): string {
  const o = lireArguments(args);
  const actuel = o.table ? lireTable(o.table) : COMPTES_DU_20_DECEMBRE;
  if (total(actuel.jours) !== 56) throw new Error(`le lot compte ${total(actuel.jours)} textes du jour, et non 56`);
  const seuil = (n: number): ReglagesPortrait => ({ ...PORTRAIT, seuilNet: F(n) });
  const B1 = comptes({ S: [5, 5], SR: [5, 5], SO: [5, 5], EP: [5, 5], EM: [3, 3], T: [2, 2], P: [2, 1], L: [2, 1] });
  const B1doux = comptes({ S: [5, 4], SR: [5, 4], SO: [5, 4], EP: [5, 4], EM: [3, 3], T: [3, 3], P: [2, 2], L: [2, 2] });
  const trois10 = comptes({ S: [5, 5], SR: [5, 5], SO: [5, 5], EP: [4, 4], EM: [3, 3], T: [3, 3], P: [2, 1], L: [2, 1] });
  const six = comptes({ S: [5, 5], SR: [5, 5], SO: [5, 4], EP: [5, 4], EM: [5, 4], T: [5, 4] });
  const quatre = comptes({ S: [7, 7], SR: [7, 7], SO: [7, 7], EP: [7, 7] });
  const grosses: CodeTension[] = ['S', 'SR', 'SO'];
  const lot = (cle: string, nom: string, jours: Comptes, entree: readonly CodeTension[], reglages: ReglagesPortrait, touche: string): Lot =>
    ({ cle, nom, jours, entree, duree: 56, reglages, touche });
  const lots: Lot[] = [
    lot('actuel', 'Lot actuel, seuil 8', actuel.jours, actuel.entree, PORTRAIT, 'aucune'),
    lot('entree', 'Lot actuel, textes d’entrée sur trois tensions à 8 textes', actuel.jours, ['SR', 'SO', 'EP'], PORTRAIT, 'aucune (choix de Contenu ; D-028 : un rejet parmi les trois)'),
    lot('b1doux', 'Quatre tensions à 9, entrée sur trois d’entre elles', B1doux, grosses, PORTRAIT, 'C24 (proposition du format)'),
    lot('b1', 'Quatre tensions à 10 (B1), entrée actuelle', B1, actuel.entree, PORTRAIT, 'C24 (proposition du format)'),
    lot('b1entree', 'Quatre tensions à 10 (B1), entrée sur trois d’entre elles', B1, grosses, PORTRAIT, 'C24 (proposition du format)'),
    lot('trois10', 'Trois tensions à 10, une à 8, entrée sur les trois à 10', trois10, grosses, PORTRAIT, 'C24 (proposition du format)'),
    lot('seuil7', 'Lot actuel, seuil 7', actuel.jours, actuel.entree, seuil(7), 'D-052 (règle 17)'),
    lot('seuil6', 'Lot actuel, seuil 6', actuel.jours, actuel.entree, seuil(6), 'D-052 (règle 17)'),
    lot('b1entree7', 'B1, entrée sur trois d’entre elles, seuil 7', B1, grosses, seuil(7), 'C24 ; D-052 (règle 17)'),
    lot('six', 'Six tensions (sans P ni L), entrée sur S, SR, SO', six, grosses, PORTRAIT, 'règle 16 (huit tensions) ; D-052 (recalage du seuil)'),
    lot('quatre', 'Quatre tensions à 14, seuil 8', quatre, grosses, PORTRAIT, 'règle 16 ; D-052 (le seuil passerait à 14)'),
    lot('quatre14', 'Quatre tensions à 14, seuil 14 (D-052)', quatre, grosses, seuil(14), 'règle 16'),
  ];
  const CONTROLES_TEST = [28, 42, 56];
  const serie = (l: Lot, p: Profil, participation: Participation, controles = CONTROLES_TEST): Fiche[] =>
    simuler({ lot: l, profil: p, participation, joueurs: o.joueurs, graine: o.graine, partInattendus: o.inattendus, controles });
  const moyen = PROFILS.find((p) => p.cle === 'moyen') as Profil;
  const sortie: string[] = [];
  const dire = (...l: string[]): void => {
    sortie.push(...l, '');
  };

  dire(
    `# Simulation du portrait (outils/simuler-portrait.ts)`,
    `Graine « ${o.graine} », ${o.joueurs} joueurs par série, ${pc(o.inattendus)} des textes avec des raisons inattendues.`,
    `Lot ${o.table ? 'relu dans la table' : 'du 20 décembre 2026'} : textes du jour par tension (sens 0 / sens 1) : ` +
      ORDRE_TENSIONS.map((t) => `${t} ${actuel.jours[t][0]}/${actuel.jours[t][1]}`).join(' ; ') +
      ` ; entrée : ${actuel.entree.join(', ')}.`,
  );

  // 1. Les cercles simulés de regles.md, refaits.
  const lignesRegles: string[][] = [];
  for (const n of [8, 10]) {
    const l: Lot = { cle: `regles${n}`, nom: '', jours: null, entree: null, duree: 91, reglages: seuil(n), touche: '' };
    const f = serie(l, moyen, 'realiste', [56, 84, 91]).filter((x) => x.regulier);
    const a12 = f.map((x) => netsAu(x, 84));
    const premiers = f.flatMap((x) => (x.premierNet ? [x.premierNet] : []));
    const a60 = f.filter((x) => x.netsA60 !== null);
    lignesRegles.push([
      String(n),
      `${quantile(a12, 0.5)} (${quantile(a12, 0.25)} à ${quantile(a12, 0.75)})`,
      String(quantile(f.map((x) => netsAu(x, 91)), 0.5)),
      pc(part(f, (x) => netsAu(x, 84) === 0)),
      `${quantile(premiers.map((x) => x.reponses), 0.5)} ; semaine ${quantile(premiers.map((x) => semaine(x.jour)), 0.5)}`,
      pc(part(a60, (x) => (x.netsA60 ?? 0) > 0)),
      pc(part(f, (x) => netsAu(x, 56) > 0)),
    ]);
  }
  dire(
    `## 1. Les cercles simulés de regles.md (section 5), refaits : tensions tirées au hasard, profil moyen, rythmes réalistes, joueurs réguliers`,
    tableau(['Seuil W', 'Nets à 12 semaines (médiane ; moitié centrale)', 'Nets à 13 semaines', 'Aucun net à 12 semaines', 'Premier net (réponses ; semaine, médianes)', 'Au moins un net à la 60e réponse', 'Au moins un net à 8 semaines'], lignesRegles),
  );

  // 2. Le lot actuel, par profil.
  const actuelLot = lots[0] as Lot;
  const lignesProfils: string[][] = [];
  const ficheActuelle = new Map<string, { assidu: Fiche[]; realiste: Fiche[] }>();
  for (const p of PROFILS) {
    const assidu = serie(actuelLot, p, 'assidu');
    const realiste = serie(actuelLot, p, 'realiste');
    ficheActuelle.set(p.cle, { assidu, realiste });
    const m = melange(assidu);
    const reguliers = realiste.filter((x) => x.regulier);
    lignesProfils.push([
      p.nom,
      m.texte,
      m.poids.toFixed(2).replace('.', ','),
      pc(part(assidu, (x) => netsAu(x, 28) > 0)),
      pc(part(assidu, (x) => netsAu(x, 42) > 0)),
      pc(part(assidu, (x) => netsAu(x, 56) > 0)),
      (assidu.reduce((s, x) => s + netsAu(x, 56), 0) / assidu.length).toFixed(2).replace('.', ','),
      pc(part(reguliers, (x) => netsAu(x, 56) > 0)),
      pc(part(realiste, (x) => netsAu(x, 56) > 0)),
    ]);
  }
  dire(
    `## 2. Le lot actuel (seuil 8) : au moins un curseur net`,
    tableau(['Profil', 'Arbitrages / penchants / tiraillés / neutres', 'Poids moyen', 'Assidu, 4 sem.', 'Assidu, 6 sem.', 'Assidu, 8 sem.', 'Nets en moyenne, assidu, 8 sem.', 'Réguliers réalistes, 8 sem.', 'Tous réalistes, 8 sem.'], lignesProfils),
  );

  // 3. La barre.
  const fichesMoyen = ficheActuelle.get('moyen') as { assidu: Fiche[]; realiste: Fiche[] };
  const rep = (x: Fiche): number => x.reponses.get(56) ?? 0;
  const groupes: [string, Fiche[]][] = [
    ['Assidus', fichesMoyen.assidu],
    ['Réalistes, réguliers', fichesMoyen.realiste.filter((x) => x.regulier)],
    ['Réalistes, tous', fichesMoyen.realiste],
  ];
  dire(
    `## 3. La barre à 8 semaines (réponses, entrée comprise ; elle est pleine à ${REGLES.barreCrans})`,
    tableau(['Joueurs', 'Réponses (médiane ; extrêmes)', 'Barre pleine (60)', 'Au moins 55', 'Au moins 50', 'Au moins 45'], groupes.map(([nom, g]) => {
      const v = g.map(rep);
      return [nom, `${quantile(v, 0.5)} ; ${Math.min(...v)} à ${Math.max(...v)}`, pc(part(g, (x) => barre(rep(x)).pleine)), pc(part(g, (x) => rep(x) >= 55)), pc(part(g, (x) => rep(x) >= 50)), pc(part(g, (x) => rep(x) >= 45))];
    })),
  );

  // 4. Les remèdes.
  const lignesRemedes: string[][] = [];
  for (const l of lots) {
    const parProfil = PROFILS.map((p) => (l === actuelLot ? (ficheActuelle.get(p.cle) as { assidu: Fiche[] }).assidu : serie(l, p, 'assidu')));
    const fm = parProfil[1] as Fiche[];
    const realistes = l === actuelLot ? (ficheActuelle.get('moyen') as { realiste: Fiche[] }).realiste : serie(l, moyen, 'realiste');
    const premiers = fm.flatMap((x) => (x.premierNet ? [semaine(x.premierNet.jour)] : []));
    const reguliers = realistes.filter((x) => x.regulier);
    const premiersReg = reguliers.flatMap((x) => (x.premierNet && x.premierNet.jour <= 56 ? [semaine(x.premierNet.jour)] : []));
    lignesRemedes.push([
      l.nom,
      ...parProfil.map((f) => pc(part(f, (x) => netsAu(x, 56) > 0))),
      pc(part(fm, (x) => netsAu(x, 42) > 0)),
      premiers.length > fm.length / 10 ? `semaine ${quantile(premiers, 0.5)}` : '—',
      (fm.reduce((s, x) => s + netsAu(x, 56), 0) / fm.length).toFixed(1).replace('.', ','),
      pc(part(reguliers, (x) => netsAu(x, 56) > 0)),
      premiersReg.length > reguliers.length / 10 ? `semaine ${quantile(premiersReg, 0.5)}` : '—',
      pc(part(realistes, (x) => netsAu(x, 56) > 0)),
      pc(part(fm, (x) => x.pasDeCote > 0)),
      l.touche,
    ]);
  }
  dire(
    `## 4. Les remèdes : au moins un curseur net à 8 semaines`,
    tableau(['Variante', ...PROFILS.map((p) => `${p.nom}, assidu`), 'Moyen, assidu, 6 sem.', 'Moyen, assidu : premier net (médiane)', 'Moyen, assidu : nets à 8 sem.', 'Moyen, réguliers réalistes', 'Moyen, réguliers réalistes : premier net (médiane)', 'Moyen, tous réalistes', 'Moyen, assidu : un Pas de Côté', 'Touche'], lignesRemedes),
  );

  // 5. Le même partage, prolongé à douze semaines (84 textes du jour, presque à parts égales).
  const douze: Lot = {
    cle: 'douze', nom: '', duree: 84, reglages: PORTRAIT, touche: '', entree: actuel.entree,
    jours: comptes({ S: [6, 5], EM: [5, 5], SR: [6, 5], P: [5, 5], T: [5, 5], SO: [6, 5], EP: [6, 5], L: [5, 5] }),
  };
  const lignesDouze: string[][] = [];
  for (const participation of ['assidu', 'realiste'] as const) {
    const f = serie(douze, moyen, participation, [56, 84]);
    const g = participation === 'assidu' ? [['Moyen, assidu', f] as const] : [['Moyen, réguliers réalistes', f.filter((x) => x.regulier)] as const, ['Moyen, tous réalistes', f] as const];
    for (const [nom, h] of g) lignesDouze.push([nom, pc(part(h, (x) => netsAu(x, 56) > 0)), pc(part(h, (x) => netsAu(x, 84) > 0)), (h.reduce((s2, x) => s2 + netsAu(x, 84), 0) / h.length).toFixed(1).replace('.', ',')]);
  }
  dire(
    `## 5. Le même partage presque égal, prolongé à douze semaines (84 textes du jour, seuil 8)`,
    tableau(['Joueurs', 'Au moins un net à 8 sem.', 'Au moins un net à 12 sem.', 'Nets en moyenne à 12 sem.'], lignesDouze),
  );

  dire(`Contrôle : ${recalculs} joueurs recalculés en entier par portrait(), unCurseurNet(), pasDeCote() et barre(), sans un écart.`);
  return sortie.join('\n');
}

if (process.argv[1] !== undefined && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.stdout.write(principal(process.argv.slice(2)));
}

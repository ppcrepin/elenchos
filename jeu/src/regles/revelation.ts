// La révélation de 18h (règles 10 et 11) : verdicts, points, jumeau (D-024), cartes identiques (R4), raison cachée
// trouvée (R5), hasard de la manche (D-041), avis du cercle (D-025), « ses surprises » (règle 19).
// Portage de `estJuste`, `redistribuer`, `verdict`, des points de `calculerRevelation` et d'`avisCercle` (essai 2).
// Écart avec l'essai 2 (`avisCercle`), D-134 l'emporte : le côté de l'avis se lit dans le mot sous le trait
// (`phraseDuMot`) ; Très défavorable et Neutre au milieu donnent « rejeté », Neutre et Très favorable « adopté », où
// l'essai disait « partagé » ; tous les autres milieux disent ce que disait l'essai.
// La raison écrite (D-154 point 1), absente de l'essai : une carte à raison écrite n'a pas de jumeau et n'est jamais
// échangée (`justeSurLaCarte`, `redistribuer`). Sans aucune marque, chaque résultat est celui d'avant
// (tests/regles/raison-ecrite-invariance.test.ts).

import { F, Fraction } from './fraction.ts';
import type { EtatManche } from './manche.ts';
import { cote, ErreurRegles, identiques } from './portrait.ts';
import type { IdCercle, IdMembre, IdTexte, Jour, Niveau, ReponseMoteur } from './types.ts';
import { REGLES } from './constantes.ts';

export type Verdict = 'juste' | 'juste_et_raison' | 'jumeau' | 'jumeau_et_raison' | 'faux' | 'passe';

export type CarteRevelee = {
  /** L'auteur de la carte servie. */
  readonly auteurServi: IdMembre;
  /** L'auteur après redistribution entre cartes identiques servies ensemble : celui de « C'était … », du Mystère et
   *  de « ses surprises ». */
  readonly auteur: IdMembre;
  readonly reponse: ReponseMoteur;
  readonly cachee: boolean;
  /** null : passée (vide à 18h). */
  readonly designe: IdMembre | null;
  readonly verdict: Verdict;
  readonly juste: boolean;
  /** Le visage posé est un jumeau (même réponse, autre auteur) : « Paul avait répondu la même chose. » Jamais sur une
   *  carte à raison écrite (D-154 point 1). */
  readonly jumeau: boolean;
  /** Carte « qui et pourquoi » : la personne et la raison sont justes (R5). */
  readonly raisonTrouvee: boolean;
  /** Une passe qui compte contre Le Sans-Faute (une carte vidée par un départ n'en est pas une). */
  readonly passeComptee: boolean;
  /** D-041 : part des visages proposés qui avaient donné cette réponse. */
  readonly h: Fraction;
};

export type MancheRevelee = {
  readonly cercle: IdCercle;
  /** Le jour de jeu de la manche ; la révélation tombe à sa fin. */
  readonly jour: Jour;
  readonly texte: IdTexte;
  readonly devineur: IdMembre;
  readonly ouverte: boolean;
  /** Vide si la manche ne s'est jamais ouverte (R10) ou s'il n'y avait rien à deviner. */
  readonly cartes: readonly CarteRevelee[];
  readonly points: number;
  readonly raisonCacheeTrouvee: boolean;
  /** D-041 : le nombre de cartes justes qu'on aurait en posant les visages au hasard. */
  readonly hasard: Fraction;
};

/**
 * Règles 10 et 11 : la manche se ferme telle qu'elle est ; un visage posé compte, une carte vide est passée.
 * `reponses` : les réponses au texte (toutes, retard compris) des membres actuels, pour le jumeau et le hasard, avec
 * leur marque « raison écrite » quand elles en ont une (D-154 point 1), que la phrase soit lue, retirée ou masquée.
 * `ordreArrivee` : les membres du cercle dans l'ordre d'arrivée (redistribution entre cartes identiques).
 */
export function revelerManche(entree: {
  readonly etat: EtatManche;
  readonly jour: Jour;
  readonly texte: IdTexte;
  readonly devineur: IdMembre;
  readonly reponses: ReadonlyMap<IdMembre, ReponseMoteur>;
  readonly ordreArrivee: readonly IdMembre[];
}): MancheRevelee {
  const { etat, reponses, ordreArrivee } = entree;
  const base = { cercle: etat.cercle, jour: entree.jour, texte: entree.texte, devineur: entree.devineur, ouverte: etat.ouverte };
  if (!etat.ouverte || etat.cartes.length === 0) {
    return { ...base, cartes: [], points: 0, raisonCacheeTrouvee: false, hasard: Fraction.ZERO };
  }
  const cartes = etat.cartes;
  // Une carte est marquée si elle l'est, ou si la réponse de son auteur l'est. Les deux viennent de deux lectures du
  // serveur : si l'une porte la marque et l'autre non, une carte à phrase serait jugée, ou échangée, comme une carte
  // « aucune », sans rien dire. Le moteur s'arrête plutôt (revue du lot 1, défaut 1). Sans aucune marque, rien ne change.
  for (const c of cartes) {
    const r = reponses.get(c.auteur);
    if (r !== undefined && (r.ecrite === true) !== (c.reponse.ecrite === true)) {
      throw new ErreurRegles('raison écrite : une carte et la réponse de son auteur ne portent pas la même marque');
    }
  }
  const comptes = redistribuer(
    cartes.map((c) => ({ auteur: c.auteur, reponse: c.reponse, designe: c.visage })),
    ordreArrivee,
  );
  const revelees = cartes.map((c, i): CarteRevelee => {
    const designe = c.visage;
    const juste = designe !== null && justeSurLaCarte(c, designe, reponses.get(designe));
    const auteur = comptes[i] as IdMembre;
    const jumeau = juste && designe !== auteur;
    const raisonTrouvee = c.cachee && juste && c.pourquoi !== null && c.pourquoi === c.reponse.raison;
    let verdict: Verdict;
    if (designe === null) verdict = 'passe';
    else if (!juste) verdict = 'faux';
    else verdict = `${jumeau ? 'jumeau' : 'juste'}${raisonTrouvee ? '_et_raison' : ''}` as Verdict;
    const bons = etat.visages.filter((v) => justeSurLaCarte(c, v, reponses.get(v))).length;
    const h = etat.visages.length === 0 ? Fraction.ZERO : F(bons, etat.visages.length);
    return {
      auteurServi: c.auteur,
      auteur,
      reponse: c.reponse,
      cachee: c.cachee,
      designe,
      verdict,
      juste,
      jumeau,
      raisonTrouvee,
      passeComptee: designe === null && !c.videeParDepart,
      h,
    };
  });
  return {
    ...base,
    cartes: revelees,
    points: revelees.filter((c) => c.juste).length,
    raisonCacheeTrouvee: revelees.some((c) => c.raisonTrouvee),
    hasard: Fraction.somme(revelees.map((c) => c.h)),
  };
}

/**
 * Règle 11 et D-024 : poser `membre`, dont la réponse au texte est `reponse` (absente : il n'en a pas, ou il est
 * parti), sur la carte est juste s'il a donné une réponse identique à celle de la carte : l'auteur lui-même, ou un
 * jumeau. Une réponse avec une raison écrite n'est identique qu'à elle-même (D-154 point 1) : sur sa carte, seul son
 * auteur est juste ; ailleurs, il ne l'est jamais. La règle lit la marque, pas la phrase : une phrase retirée ou masquée
 * ne change aucun verdict. Le cas injuste est accepté par Game design : une phrase retirée ou masquée avant la devinette
 * se lit comme la carte « aucune » d'un autre proche à la même position, et poser cet autre proche ne rapporte rien.
 * Sert au verdict et au hasard de la manche (D-041). Sans aucune marque, c'est `identiques`, comme avant.
 */
export function justeSurLaCarte(
  carte: { readonly auteur: IdMembre; readonly reponse: ReponseMoteur },
  membre: IdMembre,
  reponse: ReponseMoteur | undefined,
): boolean {
  if (reponse === undefined) return false;
  if (carte.reponse.ecrite === true) return membre === carte.auteur;
  return identiques(reponse, carte.reponse);
}

/** R4 et règle 11 : entre cartes identiques servies ensemble, chaque auteur désigné devient l'auteur de la carte où on
 *  l'a posé ; les autres vont aux cartes restantes dans l'ordre d'arrivée. Rend l'auteur compté de chaque carte. Une
 *  carte à raison écrite n'est identique à aucune autre (`identiques`) : elle reste seule, son auteur ne change jamais.
 *  Sinon, la révélation écrirait le nom d'un proche sous la phrase d'un autre (D-153 point 1 ; D-154 point 1). */
export function redistribuer(
  cartes: readonly { readonly auteur: IdMembre; readonly reponse: ReponseMoteur; readonly designe: IdMembre | null }[],
  ordreArrivee: readonly IdMembre[],
): IdMembre[] {
  const comptes = cartes.map((c) => c.auteur);
  const vus = new Set<number>();
  const rang = (m: IdMembre): number => {
    const i = ordreArrivee.indexOf(m);
    return i < 0 ? Number.MAX_SAFE_INTEGER : i;
  };
  cartes.forEach((c, i) => {
    if (vus.has(i)) return;
    const groupe: number[] = [];
    cartes.forEach((d, k) => {
      if (k === i || identiques(c.reponse, d.reponse)) groupe.push(k);
    });
    for (const k of groupe) vus.add(k);
    if (groupe.length < 2) return;
    const auteurs = groupe.map((k) => (cartes[k] as (typeof cartes)[number]).auteur);
    const pris: IdMembre[] = [];
    const libres: number[] = [];
    for (const k of groupe) {
      const d = (cartes[k] as (typeof cartes)[number]).designe;
      if (d !== null && auteurs.includes(d) && !pris.includes(d)) {
        comptes[k] = d;
        pris.push(d);
      } else {
        libres.push(k);
      }
    }
    const restants = auteurs.filter((x) => !pris.includes(x)).sort((x, y) => rang(x) - rang(y));
    libres.forEach((k, x) => {
      comptes[k] = restants[x] as IdMembre;
    });
  });
  return comptes;
}

export type LigneAvis = 'adopte' | 'rejete' | 'partage';

/** Le vote de l'Assemblée sur le texte révélé : celui que l'écran du vote écrit juste au-dessus de l'avis (« Texte
 *  adopté. », « Texte rejeté. » : `VoteDuTexte.issue`, src/contrat.ts ; `voteAffiche`, src/serveur/phrases.ts). Il n'y en
 *  a pas d'autre : le contrôle C9 refuse un texte dont l'issue n'est ni l'une ni l'autre (src/serveur/controles-textes.ts). */
export type IssueDuVote = 'adopte' | 'rejete';

/** La ligne au-dessus de la barre (règle 10, modifiée par D-130 point 3 et D-134 point 5) : « aussi » quand le côté du
 *  mot sous le trait est celui du vote de l'Assemblée, « lui » quand il est l'autre ; « était partagé » ne change pas. */
export const PHRASES_AVIS = Object.freeze({
  lui: Object.freeze({
    adopte: "Ton cercle, lui, l'aurait adopté.",
    rejete: "Ton cercle, lui, l'aurait rejeté.",
    partage: 'Ton cercle, lui, était partagé.',
  }),
  aussi: Object.freeze({
    adopte: "Ton cercle aussi l'aurait adopté.",
    rejete: "Ton cercle aussi l'aurait rejeté.",
  }),
});

/**
 * Le mot sous le trait quand les deux réponses du milieu diffèrent (un nombre pair de réponses), pour chacune des dix
 * paires « a-b » (a < b ; 1 Très défavorable … 5 Très favorable) : toujours un seul des cinq niveaux, jamais « entre …
 * et … » (D-134 point 4). Un niveau juste au milieu des deux, c'est lui (D-133 point 1 ; D-134 point 1) ; deux réponses
 * voisines, ou que deux niveaux séparent, le plus prudent, le plus près de Neutre (D-134 points 2 et 3). Le même tableau
 * est dans l'écran (public/ecrans/revelation.js, `MOT_DU_MILIEU`), qui écrit le mot à partir du milieu ;
 * tests/interface/avis-du-cercle.test.ts vérifie, paire par paire, que les deux disent la même chose.
 */
export const MOT_DU_MILIEU: Readonly<Record<string, Niveau>> = Object.freeze({
  // Voisines : la plus près de Neutre.
  '1-2': 2, '2-3': 3, '3-4': 3, '4-5': 4,
  // Un niveau juste au milieu.
  '1-3': 2, '2-4': 3, '3-5': 4, '1-5': 3,
  // Deux niveaux entre elles : Neutre (lecture de l'équipe, renversable : D-134 point 3).
  '1-4': 3, '2-5': 3,
});

/** Le mot sous le trait, d'après le milieu (règle 10 ; D-134) : la réponse du milieu, ou, entre deux réponses, celle que
 *  donne `MOT_DU_MILIEU` ; aucun milieu : null. */
export function motDuMilieu(milieu: readonly Niveau[]): Niveau | null {
  const [x, y] = milieu;
  if (x === undefined) return null;
  if (y === undefined || y === x) return x;
  const mot = MOT_DU_MILIEU[x < y ? `${x}-${y}` : `${y}-${x}`];
  if (mot === undefined) throw new Error(`règle 10 : pas de mot pour le milieu ${x} et ${y}`);
  return mot;
}

/**
 * La ligne au-dessus de la barre, à partir du mot sous le trait et de lui seul (D-134 point 5) : c'est la seule
 * fonction qui l'écrive, pour que la phrase et le mot ne puissent jamais se contredire. Très défavorable ou
 * Défavorable : « rejeté » ; Neutre : « Ton cercle, lui, était partagé. », quel que soit le vote ; Favorable ou Très
 * favorable : « adopté ». « aussi » quand ce côté est celui du vote de l'Assemblée, « lui » sinon (D-130 point 3).
 */
export function phraseDuMot(mot: Niveau, vote: IssueDuVote): { readonly ligne: LigneAvis; readonly aussi: boolean; readonly phrase: string } {
  const c = cote(mot);
  if (c === 0) return { ligne: 'partage', aussi: false, phrase: PHRASES_AVIS.lui.partage };
  const ligne: IssueDuVote = c > 0 ? 'adopte' : 'rejete';
  const aussi = ligne === vote;
  return { ligne, aussi, phrase: PHRASES_AVIS[aussi ? 'aussi' : 'lui'][ligne] };
}

export type AvisDuCercle = {
  readonly comptes: readonly [number, number, number, number, number];
  readonly milieu: readonly Niveau[];
  /** Le mot sous le trait (`motDuMilieu`). */
  readonly mot: Niveau;
  /** Le côté de ce mot. */
  readonly ligne: LigneAvis;
  /** Ce côté est celui du vote de l'Assemblée (« aussi ») ; toujours faux quand le cercle est partagé. */
  readonly aussi: boolean;
  readonly phrase: string;
};

/**
 * Règle 10 (D-025) : sur les réponses des membres actuels au texte révélé, retard compris. Sous 3 réponses : rien
 * (null). On range les n réponses de TD à TF ; n impair : la mention de rang (n + 1)/2 ; n pair : les deux du milieu, ou
 * une seule si elles sont égales. Puis le mot sous le trait (`motDuMilieu`, D-134), et de lui seul la phrase
 * (`phraseDuMot`, D-134 point 5 ; D-130 point 3) : « Ton cercle aussi l'aurait adopté. » si l'Assemblée l'a adopté,
 * « Ton cercle, lui, l'aurait adopté. » si elle l'a rejeté (et de même pour « rejeté ») ; « Ton cercle, lui, était
 * partagé. » quel que soit le vote. La réponse du joueur n'est jamais marquée (rien ici ne la distingue).
 */
export function avisDuCercle(niveaux: readonly Niveau[], vote: IssueDuVote): AvisDuCercle | null {
  const n = niveaux.length;
  if (n < REGLES.seuilAvisCercle) return null;
  const v = [...niveaux].sort((a, b) => a - b);
  const comptes: [number, number, number, number, number] = [0, 0, 0, 0, 0];
  for (const x of v) comptes[x - 1] = (comptes[x - 1] ?? 0) + 1;
  let milieu: Niveau[];
  if (n % 2 === 1) {
    milieu = [v[(n - 1) / 2] as Niveau];
  } else {
    const x = v[n / 2 - 1] as Niveau;
    const y = v[n / 2] as Niveau;
    milieu = x === y ? [x] : [x, y];
  }
  const mot = motDuMilieu(milieu) as Niveau;
  return { comptes, milieu, mot, ...phraseDuMot(mot, vote) };
}

/** Règle 19, « ses surprises » : les réponses révélées de ce proche que j'avais attribuées à un membre dont la réponse
 *  différait ; ni passes, ni textes d'entrée (ils ne sont jamais dans une manche), ni jumeau désigné (D-024, R12). */
export function sesSurprises(manchesDuJoueur: readonly MancheRevelee[], proche: IdMembre): IdTexte[] {
  const r: IdTexte[] = [];
  for (const m of manchesDuJoueur) {
    for (const c of m.cartes) if (c.auteur === proche && c.designe !== null && !c.juste) r.push(m.texte);
  }
  return r;
}

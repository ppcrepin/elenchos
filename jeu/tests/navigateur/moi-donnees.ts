// Les données inventées de « Moi, réduit » (23 décembre 2026), partagées par le test de l'onglet Moi (moi.test.ts) et
// les captures montrées au porteur (outils/captures-moi.ts) : le même Thomas des deux côtés. Joueur et réponses inventés.

import type { BilanEntree, CodeTension, CurseurDeMoi, Moi } from '../../src/contrat.ts';
import { F, type FractionLike } from '../../src/regles/fraction.ts';
import { curseurDepuis, ordreMoi } from '../../src/regles/portrait.ts';
import type { Curseur } from '../../src/regles/types.ts';
import { curseurAffiche } from '../../src/serveur/routes/entree.ts';
import type { OptionsPage } from './harnais.ts';

const flou = (tension: CurseurDeMoi['tension'], touche = false): CurseurDeMoi => ({ tension, net: false, centre: 500, largeur: 950, touche });

/** Thomas, le soir de son entrée et d'un premier texte du jour : trois tensions touchées, celles de ses trois textes
 *  d'entrée ; la barre à 4 crans. Les valeurs sont celles du moteur (règle 17) :
 *  - Sécurité ou Liberté, deux réponses (l'entrée et le texte du jour), un arbitrage et un penchant vers Liberté :
 *    W = 3/2, centre (2 + 3/2) / (4 + 3/2) = 0,636, largeur 19/20 − 7/80 × 3/2 = 0,819 ;
 *  - Égalité ou Mérite, un penchant vers Égalité : W = 1/2, centre 2 / 4,5 = 0,444, largeur 0,906 ;
 *  - Précaution ou Innovation, un Neutre : W = 0, aussi large qu'une tension jamais touchée (le cas de `touche`).
 *  L'ordre est celui que le serveur donne (règle 19) : les flous du plus étroit au plus large, puis l'ordre des tensions. */
export const MOI_DE_THOMAS: Moi = {
  pseudo: 'Thomas',
  curseurs: [
    { tension: 'S', net: false, centre: 636, largeur: 819, touche: true },
    { tension: 'EM', net: false, centre: 444, largeur: 906, touche: true },
    flou('SR'), flou('P', true), flou('T'), flou('SO'), flou('EP'), flou('L'),
  ],
  temperaments: [],
  barre: { crans: 4, total: 60 },
  ligne: 'pas_encore_forme',
};

/** La variante « tous », essayée en remplaçant la constante dans le fichier servi (harnais.ts, `remplacer`). Depuis le
 *  24 décembre 2026, la valeur du code est 'touches' (D-102) ; jusque-là, c'était l'inverse (`TOUCHES`). */
export const TOUS: NonNullable<OptionsPage['remplacer']> = [{
  fichier: 'ecrans/moi.js', de: "const VARIANTE_DE_MOI = 'touches';", par: "const VARIANTE_DE_MOI = 'tous';",
}];

// ---------------------------------------------------------------------------------------------------------------
// Le dessin des curseurs (option A de la Direction artistique, « La lampe qu'on baisse » ; 24 décembre 2026 ; rapport
// docs/etape-6/rapports/curseurs-dessin-direction-artistique.md) : deux joueurs de plus, inventés, pour le test du dessin
// (curseurs.test.ts) et les captures montrées au porteur (outils/captures-curseurs.ts). Leurs curseurs sont calculés par
// le moteur lui-même (règle 17, `curseurDepuis`, puis `curseurAffiche`, les millièmes du serveur) et rangés dans l'ordre
// de Moi (règle 19, `ordreMoi`) : rien n'est écrit à la main. Les tensions touchées sont choisies ici, sans rapport avec
// le lot du jeu, jamais lu.

/** Des sommes de la règle 17 par tension : W (les réponses pondérées) et Σwπ (leur part vers le pôle 1). */
type Sommes = Partial<Record<CodeTension, readonly [FractionLike, FractionLike]>>;
const TOUTES: readonly CodeTension[] = ['S', 'EM', 'SR', 'P', 'T', 'SO', 'EP', 'L'];

/** Les curseurs du moteur, pour les tensions données (les autres : W = 0). */
function curseursDuMoteur(sommes: Sommes, tensions: readonly CodeTension[]): Partial<Record<CodeTension, Curseur>> {
  return Object.fromEntries(tensions.map((t) => [t, curseurDepuis(F(sommes[t]?.[0] ?? 0), F(sommes[t]?.[1] ?? 0))]));
}

/** Les huit curseurs de Moi, dans l'ordre du serveur, `touche` vrai pour les tensions touchées. */
function curseursDeMoi(sommes: Sommes, touchees: readonly CodeTension[]): CurseurDeMoi[] {
  const p = curseursDuMoteur(sommes, TOUTES);
  return ordreMoi(p).map((t) => ({ ...curseurAffiche(t, p[t] as Curseur), touche: touchees.includes(t) }));
}

/** (a) Le bilan de Marie, invitée par Thomas, qui a répondu Neutre à l'un des trois textes d'entrée :
 *  - Sécurité ou Liberté : favorable, avec une raison qui sert la liberté (un arbitrage, W = 1, vers le pôle 1) ;
 *  - État ou Privé : défavorable, sans raison (un penchant, W = 1/2, vers le pôle 0) ;
 *  - Précaution ou Innovation : Neutre (W = 0 : aussi large qu'au départ, au milieu). */
const SOMMES_BILAN: Sommes = { S: [1, 1], EP: [F(1, 2), 0], P: [0, 0] };
const TOUCHEES_BILAN: readonly CodeTension[] = ['S', 'EP', 'P'];
export const BILAN_NEUTRE: BilanEntree = {
  mode: 'invite',
  curseurs: (() => {
    const p = curseursDuMoteur(SOMMES_BILAN, TOUCHEES_BILAN);
    return ordreMoi(p).map((t) => curseurAffiche(t, p[t] as Curseur));
  })(),
  barre: { crans: 3, total: 60 },
  autre: { id: 'm-thomas', pseudo: 'Thomas', rond: 'T' },
  forme: 'score', trouves: 2, surprises: 1,
};

/** (c) Thomas vers huit semaines de jeu : sept tensions touchées (la huitième n'a pas encore eu de texte), un curseur
 *  net, des curseurs à divers stades, dont deux rognés contre une borne, et un curseur touché par des seuls Neutre :
 *  - Précaution ou Innovation : W = 17/2, Σwπ = 15/2 : net (W ≥ 8), au plancher ;
 *  - Sécurité ou Liberté : W = 6 ; Égalité ou Mérite : W = 4 ; État ou Privé : W = 3, rogné contre « Privé » ;
 *    Solidarité ou Responsabilité : W = 5/2 ; Indépendance ou Ouverture : W = 1, rogné contre « Indépendance » ;
 *  - Décision locale ou nationale : des Neutre seulement, W = 0 ;
 *  - Tradition ou Changement : aucune réponse.
 *  La barre à 53 crans sur 60 ; un curseur net : le serveur n'envoie plus de ligne (règle 18, `Moi.ligne` null). */
const SOMMES_HUIT_SEMAINES: Sommes = {
  P: [F(17, 2), F(15, 2)], S: [6, F(9, 2)], EM: [4, 1], EP: [3, 3], SR: [F(5, 2), 2], SO: [1, 0], L: [0, 0],
};
export const MOI_HUIT_SEMAINES: Moi = {
  pseudo: 'Thomas',
  curseurs: curseursDeMoi(SOMMES_HUIT_SEMAINES, ['P', 'S', 'EM', 'EP', 'SR', 'SO', 'L']),
  temperaments: [],
  barre: { crans: 53, total: 60 },
  ligne: null,
};

/** Un quatrième curseur touché par un texte du jour : Moi ne montre plus seulement ceux de l'entrée (Game design,
 *  curseurs-dessin-game-design.md, partie 3). Thomas, le lendemain de son premier soir : Indépendance ou Ouverture. */
export const MOI_QUATRE_TOUCHES: Moi = {
  ...MOI_DE_THOMAS,
  curseurs: MOI_DE_THOMAS.curseurs.map((c) => (c.tension === 'SO' ? { ...c, touche: true } : c)),
  barre: { crans: 5, total: 60 },
};

/** Des curseurs nets rognés contre une borne (revue de code du dessin des curseurs, constat 3) : le cas arrive dès plus
 *  de douze réponses pondérées toutes du même côté. Thomas, après de longs mois :
 *  - Indépendance ou Ouverture : W = 16, Σwπ = 0 : net, centré à 100, rogné contre « Indépendance » ;
 *  - Égalité ou Mérite : W = 16, Σwπ = 16 : net, centré à 900, rogné contre « Mérite » ;
 *  - Précaution ou Innovation : net, au plancher, sans toucher de borne (celui de huit semaines) ;
 *  - Sécurité ou Liberté : flou, W = 6.
 *  Les quatre autres tensions sans réponse. La barre à 57 crans sur 60 ; des curseurs nets : pas de ligne. */
const SOMMES_NETS_ROGNES: Sommes = { SO: [16, 0], EM: [16, 16], P: [F(17, 2), F(15, 2)], S: [6, F(9, 2)] };
export const MOI_NETS_ROGNES: Moi = {
  pseudo: 'Thomas',
  curseurs: curseursDeMoi(SOMMES_NETS_ROGNES, ['SO', 'EM', 'P', 'S']),
  temperaments: [],
  barre: { crans: 57, total: 60 },
  ligne: null,
};

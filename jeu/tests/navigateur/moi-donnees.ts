// Les données inventées de « Moi, réduit » (23 décembre 2026), partagées par le test de l'onglet Moi (moi.test.ts) et
// les captures montrées au porteur (outils/captures-moi.ts) : le même Thomas des deux côtés. Joueur et réponses inventés.
// « Moi en entier » (lot 6) y ajoute Marie, trois mois plus tard (maquettes 4.1, 5.2, 5.3) : son portrait, ses titres,
// son historique (moi-entier.test.ts). Textes et phrases inventés, sur le modèle des maquettes.

import type { BilanEntree, CodeTension, CurseurDeMoi, Historique, LigneHistorique, MesTitres, Moi } from '../../src/contrat.ts';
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

// --- « Moi en entier » (lot 6) : Marie, début juin ------------------------------------------------------------------

/** 4.1 : Marie, trois mois après son entrée. Le Pont de Famille ; quatre curseurs nets, puis quatre flous, dans l'ordre
 *  de la maquette (règle 19) ; la barre partie, aucune ligne. */
export const MOI_DE_MARIE: Moi = {
  pseudo: 'Marie',
  curseurs: [
    { tension: 'SR', net: true, centre: 200, largeur: 250, touche: true },
    { tension: 'S', net: true, centre: 780, largeur: 250, touche: true },
    { tension: 'T', net: true, centre: 750, largeur: 250, touche: true },
    { tension: 'L', net: true, centre: 500, largeur: 250, touche: true },
    { tension: 'P', net: false, centre: 450, largeur: 800, touche: true },
    { tension: 'EM', net: false, centre: 500, largeur: 850, touche: true },
    { tension: 'SO', net: false, centre: 500, largeur: 900, touche: true },
    { tension: 'EP', net: false, centre: 550, largeur: 900, touche: true },
  ],
  temperaments: [{ temperament: 'pont', cercle: 'Famille' }],
  barre: null,
  ligne: null,
};

/** Plusieurs tempéraments (R9) : L'Original d'Amis, Le Pont de Famille, Le Mesuré. */
export const TEMPERAMENTS_PLUSIEURS: Moi['temperaments'] = [
  { temperament: 'original', cercle: 'Amis' }, { temperament: 'pont', cercle: 'Famille' }, { temperament: 'mesure', cercle: null },
];
/** Le même tempérament dans deux cercles (R9), puis Le Mesuré : « Le Pont (Famille, Amis) · Le Mesuré »
 *  (mots-jeu-entier.md, partie 1). */
export const TEMPERAMENTS_DEUX_CERCLES: Moi['temperaments'] = [
  { temperament: 'pont', cercle: 'Famille' }, { temperament: 'pont', cercle: 'Amis' }, { temperament: 'mesure', cercle: null },
];

/** 5.2 : neuf semaines de titres, la plus récente d'abord, dans deux cercles ; jamais de total. Les trois premières et
 *  la dernière sont celles de la maquette. */
export const TITRES_DE_MARIE: MesTitres = {
  temperaments: [{ temperament: 'pont', cercle: 'Famille' }],
  semaines: [
    { semaine: 'Semaine du 26 mai', titres: [{ distinction: 'fidele', cercle: 'Famille' }] },
    { semaine: 'Semaine du 19 mai', titres: [{ distinction: 'devin', cercle: 'Famille' }, { distinction: 'pas_de_cote', cercle: 'Amis' }] },
    { semaine: 'Semaine du 12 mai', titres: [{ distinction: 'devin', cercle: 'Famille' }, { distinction: 'fidele', cercle: 'Famille' }] },
    { semaine: 'Semaine du 5 mai', titres: [{ distinction: 'sans_faute', cercle: 'Amis' }] },
    { semaine: 'Semaine du 28 avril', titres: [{ distinction: 'mystere', cercle: 'Famille' }] },
    { semaine: 'Semaine du 21 avril', titres: [{ distinction: 'fidele', cercle: 'Famille' }, { distinction: 'fidele', cercle: 'Amis' }] },
    { semaine: 'Semaine du 14 avril', titres: [{ distinction: 'devin', cercle: 'Amis' }] },
    { semaine: 'Semaine du 7 avril', titres: [{ distinction: 'fidele', cercle: 'Famille' }] },
    { semaine: 'Semaine du 31 mars', titres: [{ distinction: 'fidele', cercle: 'Famille' }] },
  ],
};

const duJour = (texte: string, quand: string, titre: string, position: LigneHistorique['position'], phraseDuJour: string,
  revelation: string | null, corrige = false): LigneHistorique => ({ texte, quand, titre, position, phraseDuJour, revelation, corrige });
const dEntree = (texte: string, titre: string, position: LigneHistorique['position']): LigneHistorique =>
  ({ texte, quand: 'Pour commencer · 4 mars', titre, position, phraseDuJour: null, revelation: null, corrige: false });

/** 5.3 : ses réponses, la plus récente d'abord. Celle du vendredi pas encore révélée ; celle du mardi, d'un texte sorti
 *  des portraits (règle 20) ; ses trois textes d'entrée au bout (E6). Les trois du jeudi au mardi sont ceux de la
 *  maquette. */
export const HISTORIQUE_DE_MARIE: Historique = {
  lignes: [
    duJour('T40', 'Vendredi 4 avril', 'Permis de conduire dès 17 ans', 2, 'Aujourd’hui, tu as fait passer la précaution avant l’innovation.', null),
    duJour('T39', 'Jeudi 3 avril', 'Caméras intelligentes dans les gares', 4, 'Aujourd’hui, tu as fait passer la sécurité avant la liberté.', 'révélé vendredi à 18h'),
    duJour('T38', 'Mercredi 2 avril', 'Cantine gratuite en primaire', 4, 'Aujourd’hui, tu as fait passer l’égalité avant le mérite.', 'révélé jeudi à 18h'),
    duJour('T37', 'Mardi 1er avril', 'Éoliennes en mer près des côtes', 3, 'Aujourd’hui, tu n’as penché ni vers la tradition ni vers le changement.', 'révélé mercredi à 18h', true),
    duJour('T36', 'Lundi 31 mars', 'Commerces ouverts le dimanche', 1, 'Aujourd’hui, tu as fait passer la tradition avant le changement.', 'révélé mardi à 18h'),
    duJour('T35', 'Dimanche 30 mars', 'Service civique pour tous les jeunes', 5, 'Aujourd’hui, tu as fait passer la solidarité collective avant la responsabilité individuelle.', 'révélé lundi à 18h'),
    duJour('T34', 'Samedi 29 mars', 'Taxe sur les billets d’avion', 4, 'Aujourd’hui, tu as fait passer l’État avant le privé.', 'révélé dimanche à 18h'),
    duJour('T33', 'Vendredi 28 mars', 'Vote dès 16 ans aux élections municipales', 2, 'Aujourd’hui, tu as fait passer la décision nationale avant la décision locale.', 'révélé samedi à 18h'),
    duJour('T32', 'Jeudi 27 mars', 'Un repas végétarien par semaine à la cantine', 3, 'Aujourd’hui, tu as penché vers la sécurité.', 'révélé vendredi à 18h'),
    duJour('T31', 'Mercredi 26 mars', 'Péage à l’entrée des grandes villes', 1, 'Aujourd’hui, tu as fait passer l’ouverture avant l’indépendance.', 'révélé jeudi à 18h'),
    dEntree('T03', 'Caméras dans les transports en commun', 4),
    dEntree('T02', 'Bourses au mérite pour les lycéens', 2),
    dEntree('T01', 'Nouveaux réacteurs nucléaires', 3),
  ],
};

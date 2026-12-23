// Les données inventées de « Moi, réduit » (23 décembre 2026), partagées par le test de l'onglet Moi (moi.test.ts) et
// les captures montrées au porteur (outils/captures-moi.ts) : le même Thomas des deux côtés. Joueur et réponses inventés.

import type { CurseurDeMoi, Moi } from '../../src/contrat.ts';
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

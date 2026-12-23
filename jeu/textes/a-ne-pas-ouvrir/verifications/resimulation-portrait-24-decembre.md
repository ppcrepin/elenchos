# Resimulation du portrait avant la mise à jour du 24 décembre (Contenu)

*Dossier caché (D-070) : ce fichier nomme les tensions et les jours. Le porteur ne l'ouvre pas ; l'orchestrateur ne reçoit que les réponses fermées du rapport. Écrit le 23 décembre 2026 au soir, pour la fabrication du jeudi 24.*

## Ce qui est demandé

D-097 point 5 : resimuler le portrait sur la vraie table avant la mise à jour qui apporte le portrait. La mise à jour du 24 change Moi : avec la variante `touches`, seuls les curseurs dont la tension a reçu au moins une réponse s'affichent, et la ligne « Les prochains textes en ajouteront d'autres. » s'ajoute sous la liste tant qu'une tension n'a reçu aucune réponse. Le cas simulé : un joueur qui a fait l'entrée en trois textes, puis répond à chaque texte du jour, jours 1 à 30.

## Sources lues

- La variante : `jeu/public/ecrans/moi.js` de la branche `worktree-agent-adefecc82404ae7d7` (commit 7fd37a8, dossier `.claude/worktrees/agent-adefecc82404ae7d7/`), fonction `dessinerMoi` : `touches = curseurs.filter(c => c.touche)` ; montrés = `touches` s'il y en a au moins un, sinon les huit ; la ligne `M.dAutres` s'affiche si `montres.length < curseurs.length`. Constante `VARIANTE_DE_MOI` encore à `'tous'` sur cette branche.
- Le serveur de la même branche : `src/serveur/portrait-du-joueur.ts` (`touchees` = tensions de **toutes** les réponses du joueur, entrée comprise, quelle que soit la réponse, Neutre compris, texte retiré des portraits compris) ; `src/serveur/routes/moi.ts` (les huit curseurs dans l'ordre de `ordreMoi`, chacun avec `touche`) ; `src/contrat.ts` (`CurseurDeMoi`).
- Le calcul : `src/regles/portrait.ts` et `src/regles/constantes.ts` (identiques sur `main` et sur la branche) : largeur ℓ = max(19/20 − 7/80 × W ; 1/4), centre c = (2 + Σwπ)/(4 + W) ; Neutre et « tiraillé » pèsent 0, « penchant » 1/2, arbitrage 1 ; net dès W ≥ 8. Un curseur à W = 0 se dessine centre 500, largeur 950 millièmes (`milliemes`, `routes/entree.ts`) : exactement le dessin d'un curseur jamais touché.
- Le lot tel qu'il est aujourd'hui, après E9 et D-097 : `jeu/textes/a-ne-pas-ouvrir/lot-test.json` sur la branche de travail (dernier changement : 7ddf097, « D-097 appliqué » ; empreinte SHA-256 commençant par 64fe8043a1d31fa4) ; 30 textes : 3 d'entrée, 27 du jour (rangs 1 à 27), aucun erratum, aucun texte retiré des portraits. Le jour 28 est la case à pourvoir (D-097 point 3) ; les jours 29 et 30 n'ont pas de texte au lot. `table.md` donne, pour les cases prévues des jours 28 à 30, des tensions déjà touchées (EM, SO, L) ; la case du jour 28 suit désormais la règle de priorité de D-097 point 1, sans « Tradition ou changement » (D-081 point 1).
- Le rang k s'ouvre le k-ième jour à 18h (`src/serveur/textes.ts`, partie 2). Les comptes ci-dessous ne changent pas d'un rang à l'autre autour des jours 7, 14 et 30 : la lecture « avant ou après la réponse du jour » donne les mêmes nombres.

## Calendrier et curseurs montrés

Toute réponse touche sa tension : les comptes ne dépendent pas de ce que répond le joueur.

| Rang | Tension du texte | Curseurs montrés après la réponse | Nouvelle tension | « Les prochains textes… » |
|---|---|---|---|---|
| entrée | EM, P, SO | 3 | EM, P, SO | oui |
| 1 | S | 4 | S | oui |
| 2 | EP | 5 | EP | oui |
| 3 | S | 5 |  | oui |
| 4 | SO | 5 |  | oui |
| 5 | SR | 6 | SR | oui |
| 6 | EP | 6 |  | oui |
| 7 | S | 6 |  | oui |
| 8 | SR | 6 |  | oui |
| 9 | S | 6 |  | oui |
| 10 | P | 6 |  | oui |
| 11 | EP | 6 |  | oui |
| 12 | EM | 6 |  | oui |
| 13 | SO | 6 |  | oui |
| 14 | S | 6 |  | oui |
| 15 | SO | 6 |  | oui |
| 16 | EM | 6 |  | oui |
| 17 | EP | 6 |  | oui |
| 18 | SO | 6 |  | oui |
| 19 | SR | 6 |  | oui |
| 20 | EP | 6 |  | oui |
| 21 | SR | 6 |  | oui |
| 22 | P | 6 |  | oui |
| 23 | SR | 6 |  | oui |
| 24 | L | 7 | L | oui |
| 25 | SO | 7 |  | oui |
| 26 | EP | 7 |  | oui |
| 27 | SO | 7 |  | oui |
| 28 | (aucun texte au lot) | 7 |  | oui |
| 29 | (aucun texte au lot) | 7 |  | oui |
| 30 | (aucun texte au lot) | 7 |  | oui |

Au rang 7 : 6 ; au rang 14 : 6 ; au rang 30 : 7.
Jamais touchées dans les 30 jours : 1 (T).
Réponses par tension au rang 30 : S 5 ; EM 3 ; SR 5 ; P 3 ; T 0 ; SO 7 ; EP 6 ; L 1.
Première apparition : EM au rang entrée, avec 1 réponse(s) à cette tension ; P au rang entrée, avec 1 réponse(s) à cette tension ; SO au rang entrée, avec 1 réponse(s) à cette tension ; S au rang 1, avec 1 réponse(s) à cette tension ; EP au rang 2, avec 1 réponse(s) à cette tension ; SR au rang 5, avec 1 réponse(s) à cette tension ; L au rang 24, avec 1 réponse(s) à cette tension.

Ce qu'on en tire :
- 3 curseurs après l'entrée (EM, P, SO), 4 au jour 1 (S), 5 au jour 2 (EP), 6 du jour 5 (SR) au jour 23, 7 du jour 24 (L) au jour 30.
- « Tradition ou changement » (T) n'a aucun texte dans les 30 jours : son curseur n'apparaît jamais. C'est D-081 point 1.
- « Décision locale ou nationale » (L) n'a qu'un texte, au jour 24 : c'est la tension « presque absente » de D-097 point 1. Avec la variante `touches`, son curseur manque du jour 5 au jour 23 (19 jours).
- Chaque curseur apparaît avec **une seule** réponse à sa tension : les trois textes d'entrée sont de trois tensions différentes (C19), et il n'y a qu'un texte par jour. Les 7 apparitions peuvent donc toutes se faire sur une réponse Neutre (ou « tiraillée »), à la largeur du départ.
- Aucun curseur ne peut devenir net dans les 30 jours : la tension la plus servie (SO) n'a que 7 réponses, W ≤ 7 < 8.
- La ligne « Les prochains textes en ajouteront d'autres. » s'affiche tous les jours, de l'entrée au jour 30 (7 < 8). Elle reste affichée tant que T n'a reçu aucun texte, c'est-à-dire, avec le lot actuel, jusqu'à la fin du lot : aucun texte de T n'est au lot ni prévu au jour 28 (D-081 point 1) ; la recherche continue pour après le jour 28 (D-081 point 4), sans texte propre trouvé à ce jour. Au jour 24, la promesse est tenue une fois (L) ; ensuite, pour T, elle ne repose sur aucun texte. Elle ne disparaîtrait que si un texte de T entrait au lot, ou si le jeu passait à sept tensions (D-081 point 5, question au porteur).

## Joueurs inventés : combien voient un curseur apparaître aussi large qu'au départ

Les profils sont ceux de `jeu/outils/simuler-portrait.ts` (copiés : le fichier ne les exporte pas), plus un cas limite « toujours Neutre ». Les raisons viennent du vrai lot (côté, pôle, ordre d'affichage par `ordreDesRaisons`) ; la seule différence avec l'outil : faute de raison attendue de son côté, le joueur prend une raison de son côté (le vrai lot en a une attendue de chaque côté sur chaque texte, ce repli ne joue pas). Chaque apparition est recalculée par `portrait()` du moteur et `milliemes` du serveur : 0 écart entre « W = 0 » et « dessin 500/950 ».

Un curseur « apparaît aussi large qu’au départ » si, à la réponse qui le fait apparaître, son poids W reste 0 (Neutre, ou « tiraillé » : raison du pôle opposé), donc centre 500 et largeur 950 millièmes, le dessin exact d’un curseur jamais touché.

| Profil | Joueurs avec ≥ 1 curseur apparu aussi large qu’au départ | Curseurs apparus ainsi, en moyenne (sur 7) | dont par Neutre | dont par « tiraillé » | Joueurs avec ≥ 1 curseur montré encore à 950 au rang 30 | Curseurs montrés à 950 au rang 30, en moyenne | Ligne « Les prochains textes… » au rang 30 | Écarts moteur/recopie |
|---|---|---|---|---|---|---|---|---|
| Très tranché | 15 % | 0,16 | 0,05 | 0,11 | 2 % | 0,02 | 100 % | 0 |
| Moyen | 77 % | 1,31 | 1,10 | 0,21 | 20 % | 0,21 | 100 % | 0 |
| Modéré | 96 % | 2,59 | 2,31 | 0,28 | 42 % | 0,46 | 100 % | 0 |
| Souvent « aucune » | 71 % | 1,15 | 1,06 | 0,09 | 17 % | 0,17 | 100 % | 0 |
| Au hasard | 98 % | 2,90 | 1,40 | 1,51 | 49 % | 0,59 | 100 % | 0 |
| Toujours Neutre (cas limite) | 100 % | 7,00 | 7,00 | 0,00 | 100 % | 7,00 | 100 % | 0 |

Détail :
- Très tranché : joueurs avec ≥ 1 curseur apparu par une seule réponse Neutre : 5 % ; apparus aussi larges, par tension : EM 2 %, L 2 %, P 3 %, EP 2 %, S 3 %, SO 4 %, SR 2 % ; encore à 950 au rang 30, par tension : L 2 %.
- Moyen : joueurs avec ≥ 1 curseur apparu par une seule réponse Neutre : 70 % ; apparus aussi larges, par tension : SR 17 %, S 18 %, EM 17 %, L 18 %, SO 25 %, EP 18 %, P 19 % ; encore à 950 au rang 30, par tension : EM 1 %, L 18 %, P 1 %, S 0 %, SR 0 %.
- Modéré : joueurs avec ≥ 1 curseur apparu par une seule réponse Neutre : 94 % ; apparus aussi larges, par tension : EM 36 %, SO 47 %, S 37 %, EP 33 %, L 35 %, P 36 %, SR 35 % ; encore à 950 au rang 30, par tension : L 35 %, P 5 %, EM 4 %, S 1 %, SR 1 %, EP 0 %, SO 0 %.
- Souvent « aucune » : joueurs avec ≥ 1 curseur apparu par une seule réponse Neutre : 68 % ; apparus aussi larges, par tension : SO 19 %, SR 16 %, L 16 %, EM 16 %, EP 17 %, S 16 %, P 17 % ; encore à 950 au rang 30, par tension : L 16 %, S 0 %, P 1 %, EM 1 %, SR 0 %, EP 0 %.
- Au hasard : joueurs avec ≥ 1 curseur apparu par une seule réponse Neutre : 79 % ; apparus aussi larges, par tension : S 51 %, SO 45 %, EP 35 %, P 51 %, SR 36 %, L 36 %, EM 36 % ; encore à 950 au rang 30, par tension : L 36 %, P 10 %, EM 10 %, S 1 %, EP 0 %, SR 1 %, SO 0 %.
- Toujours Neutre (cas limite) : joueurs avec ≥ 1 curseur apparu par une seule réponse Neutre : 100 % ; apparus aussi larges, par tension : EM 100 %, P 100 %, SO 100 %, S 100 %, EP 100 %, SR 100 %, L 100 % ; encore à 950 au rang 30, par tension : S 100 %, EM 100 %, SR 100 %, P 100 %, SO 100 %, EP 100 %, L 100 %.

Lecture :
- Profil moyen : 77 % des joueurs voient au moins un curseur apparaître aussi large qu'au départ (70 % par une réponse Neutre seule), 1,31 curseur en moyenne sur 7 (1,10 par Neutre, 0,21 par « tiraillé »).
- L est le cas qui dure : avec un seul texte, un joueur qui y répond Neutre garde ce curseur à la largeur du départ jusqu'au jour 30 et au-delà (18 % des joueurs moyens, 35 % des modérés).
- Ce n'est pas une erreur de calcul : le contrat le prévoit (`CurseurDeMoi.touche` : « touché par des réponses Neutre, aussi large qu'au premier jour »). Mais la variante ne tient pas tout à fait ce qu'elle annonce : un curseur « touché » peut ne rien dire de plus qu'un curseur jamais touché.

## Le contrôle

1. Sur l'arbre de travail de la branche, le 23 au soir (`cd jeu && npm run -s controle` ; commit 48598a6, plus des changements non commités d'autres agents ; variante absente) : code 0. Relancé après l'écriture de ce fichier : code 0, même sortie.

```
Textes, textes/exemple.json (exemple) : 2 textes, OK.
Textes, textes/a-ne-pas-ouvrir/lot-test.json (final) : 30 textes, OK.
  C4 : 1 notes
  C16 : 6 confirmés
  C17 : 3 confirmés
  C18 : 9 confirmés
  C22 : 1 notes
  C24 : 4 confirmés
  C27 : 2 notes
Contrôle : OK (types, secrets dans les fichiers et l’historique, journaux, adresses, mesure extérieure, noms de modèles, versions exactes, textes).
code 0
```

2. Sur une copie jetable (clone local dans le dossier de travail temporaire, rien poussé) : branche de la variante (7fd37a8) fusionnée avec la branche de travail (48598a6), sans conflit, puis `VARIANTE_DE_MOI = 'touches'` ; mêmes modules que la branche de la variante. Code 0, sortie identique :

```
Textes, textes/exemple.json (exemple) : 2 textes, OK.
Textes, textes/a-ne-pas-ouvrir/lot-test.json (final) : 30 textes, OK.
  C4 : 1 notes
  C16 : 6 confirmés
  C17 : 3 confirmés
  C18 : 9 confirmés
  C22 : 1 notes
  C24 : 4 confirmés
  C27 : 2 notes
Contrôle : OK (types, secrets dans les fichiers et l’historique, journaux, adresses, mesure extérieure, noms de modèles, versions exactes, textes).
code 0
```

## Réponses

1. Curseurs vus : **6** au jour 7, **6** au jour 14, **7** au jour 30.
2. Une tension n'apparaît jamais dans les 30 jours : **oui, 1** (T).
3. Un curseur peut apparaître pour la première fois avec une seule réponse Neutre, aussi large qu'au départ : **oui**. Structurellement 7 cas sur 7 (chaque curseur apparaît avec une seule réponse). Profil moyen simulé : 70 % des joueurs au moins une fois par Neutre ; 1,10 curseur par joueur en moyenne.
4. La ligne « Les prochains textes en ajouteront d'autres. » reste affichée au jour 30 : **oui** (100 % des joueurs, tous profils).
5. Le contrôle passe : **oui**, code 0, sur la branche de travail et sur la fusion avec la variante `touches`.

## Verdict de Contenu

La variante `touches` est **sûre pour la fabrication du 24**, sur ce que Contenu vérifie : le calcul est exact, l'écran ne montre jamais moins de 3 curseurs, aucune tension n'est montrée à tort, le contrôle passe. Trois réserves, qui ne bloquent pas la fabrication :
- **La ligne promet ce que le lot ne tient pas pour T.** Elle reste affichée pour tous jusqu'à la fin du lot actuel. À trancher par UX et Game design avant que le manque ne se prolonge : garder, reformuler, ou la lier à la question des sept tensions.
- **Un curseur nouveau est souvent un curseur vide.** 7 apparitions sur 7 peuvent se faire à la largeur du départ ; le cas de L dure, faute d'un second texte.
- **La variante montre la composition du lot.** Le porteur, qui joue, verra du jour 5 au jour 23 que deux tensions n'ont pas encore de texte ; l'une est nommée au journal (D-081), l'autre est celle que D-097 ne nomme pas. Au jour 24, le curseur de L apparaît juste après la réponse, ce qui dit la tension du texte du jour. La règle 16 ne cache la tension qu'avant la réponse ; la variante `tous` laissait voir la même chose, mais seulement à qui compare les curseurs.

## Limites

- Les joueurs sont inventés ; les parts dépendent des profils. Les comptes des questions 1, 2 et 4, eux, ne dépendent d'aucun profil.
- La simulation recopie le filtre de l'écran et la règle `touche` du serveur ; elle n'a pas fait tourner l'écran réel ni le serveur avec une base.
- La copie testée est une fusion locale ; la fabrication réelle se fera sur la fusion que fera le travail de Moi, à recontrôler.
- Le seuil de 8 sur huit semaines (hypothèse de Game design notée par D-097 point 5) n'est pas resimulé ici : `outils/simuler-portrait.ts --table` exige 56 textes du jour, et la table en compte 55. Dans les 30 jours, aucun curseur ne peut être net.
- Les jours 28 à 30 sont lus sans texte (le lot actuel). Un texte de T placé au jour 29 ou 30 ferait 8 curseurs et retirerait la ligne ; rien de tel n'est prévu.

## Annexe : le script

Lancé depuis le dossier de travail temporaire : `node contenu-resimulation-moi.ts /home/user/elenchos/jeu 4000`. Graine fixe : relancé, il redonne les mêmes chiffres.

```ts
// Contenu, 23 décembre 2026 (pour la mise à jour du 24) : resimulation de Moi, variante « touches », jours 1 à 30,
// sur le vrai lot (jeu/textes/a-ne-pas-ouvrir/lot-test.json). Le moteur est celui du jeu (src/regles/portrait.ts) ;
// `touche` et le filtre de l'écran sont recopiés de src/serveur/portrait-du-joueur.ts, routes/moi.ts et
// public/ecrans/moi.js (branche worktree-agent-adefecc82404ae7d7, commit 7fd37a8). Les profils de joueurs sont ceux de
// jeu/outils/simuler-portrait.ts (copiés, le fichier ne les exporte pas).
//
// Usage : node contenu-resimulation-moi.ts <chemin du jeu/> [joueurs]

import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const JEU = process.argv[2];
if (!JEU) throw new Error('chemin de jeu/ manquant');
const JOUEURS = Number.parseInt(process.argv[3] ?? '4000', 10);

const { portrait, classer, cote, ordreMoi } = await import(join(JEU, 'src/regles/portrait.ts'));
const { ORDRE_TENSIONS } = await import(join(JEU, 'src/regles/tensions.ts'));
const { ordreDesRaisons } = await import(join(JEU, 'src/serveur/controles-textes.ts'));

type Pole = 0 | 1;
type Niveau = 1 | 2 | 3 | 4 | 5;
type Raison = { rang: 1 | 2 | 3 | 4; cote: 'pour' | 'contre'; pole: Pole | 'aucun' };
type Texte = { id: string; tension: string; sens: Pole; raisons: Raison[] };
type Reponse = { niveau: Niveau; raison: 1 | 2 | 3 | 4 | 'aucune' };

// --- Le lot ---------------------------------------------------------------------------------------------------------
const lot = JSON.parse(readFileSync(join(JEU, 'textes/a-ne-pas-ouvrir/lot-test.json'), 'utf8')) as {
  lot: { etat?: string }; textes: { id: string; role: string; rang: number; tension: string; sens: Pole; erratum: unknown;
    raisons: { id: string; cote: 'pour' | 'contre'; pole: Pole | 'aucun' }[] }[];
};
const moteur = (t: (typeof lot.textes)[number]): Texte => {
  const ordre = ordreDesRaisons(t.id, t.raisons.map((r) => r.id)) as string[];
  return { id: t.id, tension: t.tension, sens: t.sens,
    raisons: ordre.map((id, i) => { const r = t.raisons.find((x) => x.id === id)!; return { rang: (i + 1) as 1 | 2 | 3 | 4, cote: r.cote, pole: r.pole }; }) };
};
const entree = lot.textes.filter((t) => t.role === 'entree').sort((a, b) => a.rang - b.rang).map(moteur);
const parRang = new Map(lot.textes.filter((t) => t.role === 'jour').map((t) => [t.rang, moteur(t)]));
const errata = lot.textes.filter((t) => t.erratum !== null).length;
const DUREE = 30;

const sortie: string[] = [];
const dire = (s = ''): void => { sortie.push(s); };

dire(`Lot : ${lot.textes.length} textes (${entree.length} d'entrée, ${parRang.size} du jour, rangs ${Math.min(...parRang.keys())} à ${Math.max(...parRang.keys())}) ; errata : ${errata}.`);
dire(`Entrée : ${entree.map((t) => t.tension).join(', ')}.`);
dire();

// --- 1. Le calendrier et les curseurs touchés, déterministes (toute réponse touche) --------------------------------
dire('## Calendrier et curseurs montrés (variante « touches »)');
dire();
dire('| Rang | Tension du texte | Curseurs montrés après la réponse | Nouvelle tension | « Les prochains textes… » |');
dire('|---|---|---|---|---|');
const touchees = new Set<string>(entree.map((t) => t.tension));
const premiere = new Map<string, { rang: number; reponsesALaTension: number }>();
for (const t of entree) premiere.set(t.tension, { rang: 0, reponsesALaTension: entree.filter((x) => x.tension === t.tension).length });
dire(`| entrée | ${entree.map((t) => t.tension).join(', ')} | ${touchees.size} | ${entree.map((t) => t.tension).join(', ')} | ${touchees.size < 8 ? 'oui' : 'non'} |`);
const montresAu = new Map<number, number>();
const reponsesParTension = new Map<string, number>(ORDRE_TENSIONS.map((x: string) => [x, 0]));
for (const t of entree) reponsesParTension.set(t.tension, (reponsesParTension.get(t.tension) ?? 0) + 1);
for (let k = 1; k <= DUREE; k++) {
  const t = parRang.get(k);
  let nouvelle = '';
  if (t) {
    reponsesParTension.set(t.tension, (reponsesParTension.get(t.tension) ?? 0) + 1);
    if (!touchees.has(t.tension)) { nouvelle = t.tension; premiere.set(t.tension, { rang: k, reponsesALaTension: reponsesParTension.get(t.tension)! }); }
    touchees.add(t.tension);
  }
  montresAu.set(k, touchees.size);
  dire(`| ${k} | ${t ? t.tension : '(aucun texte au lot)'} | ${touchees.size} | ${nouvelle} | ${touchees.size < 8 ? 'oui' : 'non'} |`);
}
dire();
dire(`Au rang 7 : ${montresAu.get(7)} ; au rang 14 : ${montresAu.get(14)} ; au rang 30 : ${montresAu.get(30)}.`);
const jamais = (ORDRE_TENSIONS as string[]).filter((x) => !touchees.has(x));
dire(`Jamais touchées dans les ${DUREE} jours : ${jamais.length} (${jamais.join(', ') || 'aucune'}).`);
dire(`Réponses par tension au rang 30 : ${(ORDRE_TENSIONS as string[]).map((x) => `${x} ${reponsesParTension.get(x)}`).join(' ; ')}.`);
dire(`Première apparition : ${[...premiere].map(([x, p]) => `${x} au rang ${p.rang === 0 ? 'entrée' : p.rang}, avec ${p.reponsesALaTension} réponse(s) à cette tension`).join(' ; ')}.`);
dire();

// --- 2. Les joueurs inventés (profils de simuler-portrait.ts) ------------------------------------------------------
type Alea = () => number;
function alea(cle: string): Alea {
  const h = createHash('sha256').update(cle, 'utf8').digest();
  let a = h.readUInt32LE(0), b = h.readUInt32LE(4), c = h.readUInt32LE(8), d = h.readUInt32LE(12);
  const s = (): number => { const t = (((a + b) | 0) + d) | 0; d = (d + 1) | 0; a = b ^ (b >>> 9); b = (c + (c << 3)) | 0; c = (c << 21) | (c >>> 11); c = (c + t) | 0; return (t >>> 0) / 4294967296; };
  for (let i = 0; i < 12; i++) s();
  return s;
}
const gauss = (r: Alea): number => { const u = 1 - r(); const v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
const un = <T,>(r: Alea, l: readonly T[]): T => l[Math.floor(r() * l.length)] as T;
type Profil = { cle: string; position: (r: Alea) => number; bruit: number; bandeNeutre: number; aucune: number; autreCote: number; inattendu: (r: Alea) => number; auHasard?: true; toujoursNeutre?: true };
const nuanceMoyenne = (r: Alea): number => { const u = r(); return u < 0.5 ? 0 : u < 0.75 ? 1 / 4 : 1 / 2; };
const PROFILS: Profil[] = [
  { cle: 'Très tranché', position: (r) => (r() < 0.5 ? 0.15 * r() : 1 - 0.15 * r()), bruit: 0.15, bandeNeutre: 0.1, aucune: 0.03, autreCote: 0.02, inattendu: () => 0.05 },
  { cle: 'Moyen', position: (r) => r(), bruit: 0.2, bandeNeutre: 0.16, aucune: 0.1, autreCote: 0.04, inattendu: nuanceMoyenne },
  { cle: 'Modéré', position: (r) => 0.3 + 0.4 * r(), bruit: 0.2, bandeNeutre: 0.2, aucune: 0.1, autreCote: 0.05, inattendu: () => 0.5 },
  { cle: 'Souvent « aucune »', position: (r) => r(), bruit: 0.2, bandeNeutre: 0.16, aucune: 0.6, autreCote: 0.04, inattendu: nuanceMoyenne },
  { cle: 'Au hasard', position: () => 0.5, bruit: 0, bandeNeutre: 0, aucune: 0, autreCote: 0, inattendu: () => 0, auHasard: true },
  { cle: 'Toujours Neutre (cas limite)', position: () => 0.5, bruit: 0, bandeNeutre: 0, aucune: 0, autreCote: 0, inattendu: () => 0, toujoursNeutre: true },
];
function niveauDepuis(v: number, bande: number): Niveau { if (v < 0.2) return 1; if (v < 0.5 - bande / 2) return 2; if (v <= 0.5 + bande / 2) return 3; if (v < 0.8) return 4; return 5; }
function repondre(p: Profil, position: number, nuance: number, t: Texte, r: Alea): Reponse {
  if (p.toujoursNeutre) return { niveau: 3, raison: un(r, [1, 2, 3, 4, 'aucune'] as const) };
  if (p.auHasard) return { niveau: (1 + Math.floor(r() * 5)) as Niveau, raison: un(r, [1, 2, 3, 4, 'aucune'] as const) };
  const x = Math.min(1, Math.max(0, position + p.bruit * gauss(r)));
  const niveau = niveauDepuis(t.sens === 1 ? x : 1 - x, p.bandeNeutre);
  const c = cote(niveau);
  if (c === 0) return { niveau, raison: r() < p.aucune ? 'aucune' : un(r, [1, 2, 3, 4] as const) };
  if (r() < p.aucune) return { niveau, raison: 'aucune' };
  const monCote = c > 0 ? 'pour' : 'contre';
  if (r() < p.autreCote) return { niveau, raison: un(r, t.raisons.filter((x2) => x2.cote !== monCote)).rang };
  const pi: Pole = c > 0 ? t.sens : t.sens === 1 ? 0 : 1;
  const miennes = t.raisons.filter((x2) => x2.cote === monCote);
  const attendues = miennes.filter((x2) => x2.pole === pi);
  const inattendues = miennes.filter((x2) => x2.pole !== pi);
  if (inattendues.length > 0 && r() < nuance) return { niveau, raison: un(r, inattendues).rang };
  return { niveau, raison: un(r, attendues.length > 0 ? attendues : miennes).rang };
}

// Fraction du moteur → millièmes : la fonction du serveur (routes/entree.ts, `milliemes`), recopiée.
const milliemes = (f: { n: bigint; d: bigint }): number => {
  if (f.d <= 0n) throw new RangeError('fraction');
  return Math.max(0, Math.min(1000, Number((f.n * 2000n + f.d) / (2n * f.d))));
};

dire('## Joueurs inventés, assidus (réponse à chaque texte servi), 4000 par profil, graine « resimulation-24-decembre »');
dire();
dire('Un curseur « apparaît aussi large qu’au départ » si, à la réponse qui le fait apparaître, son poids W reste 0 (Neutre, ou « tiraillé » : raison du pôle opposé), donc centre 500 et largeur 950 millièmes, le dessin exact d’un curseur jamais touché.');
dire();
dire('| Profil | Joueurs avec ≥ 1 curseur apparu aussi large qu’au départ | Curseurs apparus ainsi, en moyenne (sur 7) | dont par Neutre | dont par « tiraillé » | Joueurs avec ≥ 1 curseur montré encore à 950 au rang 30 | Curseurs montrés à 950 au rang 30, en moyenne | Ligne « Les prochains textes… » au rang 30 | Écarts moteur/recopie |');
dire('|---|---|---|---|---|---|---|---|---|');
const pc = (x: number): string => `${Math.round(100 * x)} %`;
const detail: string[] = [];
for (const p of PROFILS) {
  let auMoinsUnNeutre = 0; const parTension = new Map<string, number>(); const largeA30ParTension = new Map<string, number>();
  let auMoinsUn = 0, totalApparus = 0, parNeutre = 0, parTiraille = 0, encoreLarges = 0, totalLargesA30 = 0, ligneA30 = 0, ecarts = 0;
  for (let j = 0; j < JOUEURS; j++) {
    const r = alea(`resimulation-24-decembre|${p.cle}|${j}`);
    const positions = Object.fromEntries((ORDRE_TENSIONS as string[]).map((x) => [x, p.position(r)]));
    const nuance = p.inattendu(r);
    const garde: { texte: Texte; reponse: Reponse; entree: boolean; jour: number; instant: number }[] = [];
    const vues = new Set<string>();
    let apparusLarges = 0; let apparusNeutres = 0;
    const enregistrer = (t: Texte, rep: Reponse, entreeFlag: boolean, jour: number): void => {
      garde.push({ texte: t, reponse: rep, entree: entreeFlag, jour, instant: jour * 1000 + garde.length });
      if (!vues.has(t.tension)) {
        vues.add(t.tension);
        const cl = classer(t, rep);
        const pr = portrait(garde);
        const cur = pr[t.tension];
        const large = milliemes(cur.l) === 950 && milliemes(cur.c) === 500;
        if (large !== cl.w.estZero()) ecarts += 1;
        if (large) { apparusLarges += 1; parTension.set(t.tension, (parTension.get(t.tension) ?? 0) + 1); if (cl.classe === 'neutre') { parNeutre += 1; apparusNeutres += 1; } else parTiraille += 1; }
      }
    };
    // L'entrée : trois réponses (les profils répondent à l'entrée comme aux autres textes).
    for (const t of entree) enregistrer(t, repondre(p, positions[t.tension]!, nuance, t, r), true, 0);
    for (let k = 1; k <= DUREE; k++) { const t = parRang.get(k); if (t) enregistrer(t, repondre(p, positions[t.tension]!, nuance, t, r), false, k); }
    // Au rang 30 : ce que le serveur sert (routes/moi.ts) et ce que l'écran garde (ecrans/moi.js, variante « touches »).
    const pr = portrait(garde);
    const touche = new Set(garde.map((g) => g.texte.tension));
    const curseurs = (ordreMoi(pr) as string[]).map((x) => ({ tension: x, centre: milliemes(pr[x].c), largeur: milliemes(pr[x].l), touche: touche.has(x) }));
    const touches = curseurs.filter((c) => c.touche);
    const montres = touches.length > 0 ? touches : curseurs;
    const reste = montres.length < curseurs.length;
    if (reste) ligneA30 += 1;
    const largesListe = montres.filter((c) => c.largeur === 950 && c.centre === 500);
    const larges = largesListe.length;
    for (const c of largesListe) largeA30ParTension.set(c.tension, (largeA30ParTension.get(c.tension) ?? 0) + 1);
    if (apparusNeutres > 0) auMoinsUnNeutre += 1;
    if (larges > 0) encoreLarges += 1;
    totalLargesA30 += larges;
    if (apparusLarges > 0) auMoinsUn += 1;
    totalApparus += apparusLarges;
  }
  detail.push(`- ${p.cle} : joueurs avec ≥ 1 curseur apparu par une seule réponse Neutre : ${pc(auMoinsUnNeutre / JOUEURS)} ; apparus aussi larges, par tension : ${[...parTension].map(([x, n]) => `${x} ${pc(n / JOUEURS)}`).join(', ')} ; encore à 950 au rang 30, par tension : ${[...largeA30ParTension].map(([x, n]) => `${x} ${pc(n / JOUEURS)}`).join(', ') || 'aucune'}.`);
  dire(`| ${p.cle} | ${pc(auMoinsUn / JOUEURS)} | ${(totalApparus / JOUEURS).toFixed(2).replace('.', ',')} | ${(parNeutre / JOUEURS).toFixed(2).replace('.', ',')} | ${(parTiraille / JOUEURS).toFixed(2).replace('.', ',')} | ${pc(encoreLarges / JOUEURS)} | ${(totalLargesA30 / JOUEURS).toFixed(2).replace('.', ',')} | ${pc(ligneA30 / JOUEURS)} | ${ecarts} |`);
}
dire();
dire('Détail :');
for (const l of detail) dire(l);
dire();
process.stdout.write(sortie.join('\n') + '\n');
```

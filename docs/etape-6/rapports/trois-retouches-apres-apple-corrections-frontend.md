<!-- Corrections de Front-end, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Trois retouches pour après la relecture d'Apple : les corrections de Front-end

Les six constats et les mineurs M1 à M5 et M7 sont corrigés sur ma branche. Le vrai lot passe C33, et la marge minimale de ses textes d'entrée est de **21,4 px** (rang 3, en 360 × 640).

- **Branche** : `worktree-agent-a4f9dc1447b555a6f`.
- **Dernier commit** : `9c2f4fd6`, sur `6107cb24`. Rien n'est poussé ni fusionné.
- **Migration : non.** Le diff est vide sous `src/base/migrations` et `src/regles`, donc le calcul du portrait n'est pas touché.

## Les constats

**A1, le pseudo long.** La place est mesurée avec un invitant au pseudo de 24 signes, « Wladimir Montgomery-Wood », et « Très défavorable ».
- Le test vérifie que ce pseudo est accepté par `pseudoAcceptable`, qu'il a 24 signes et que sa ligne tient sur deux lignes à l'écran.
- « Marie-Charlotte Dumoulin » tenait sur une ligne : la police est étroite.
- La place mesurée est de 266,859 px en 375 × 667 et de 263,859 px en 360 × 640, soit exactement une ligne de `.p` de moins qu'avant (23,19 px).
- `place` vaut donc 266 et 263, contre 290 et 287 avant.
- Les tests sans base sont recalés : 9 tests.
  - Avec le pseudo sur une ligne, ils retrouvent toujours +3, −17 et −10.
  - Ils épinglent les marges du pire cas, réserve comprise : +1 px en 375 × 667 avec la ligne courte ; −25 px en 360 × 640 ; −19 px avec l'amendement retiré ; −38 px avec la forme la plus longue.
- Conséquence : le pire cas des autres tests, même avec la ligne courte, est désormais refusé en 360 × 640. Il passe en 375 × 667. Avec des raisons de 60 signes, il passe partout.

**A2, la réserve pour WebKit.** `RESERVE_WEBKIT = 4` est ôtée à la place par la nouvelle fonction `margeDeLEntreeRevelee` : C33 refuse sous zéro.
- Le commentaire dit pourquoi : l'application tourne sur WebKit, et la place est mesurée dans Chromium.
- Il dit aussi ce qui la lèverait : une mesure de 1.6 sur un iPhone SE ou dans le WebKit de Playwright, avec les cas du test, qui trouverait la même place.
- Rien n'a été installé.

**A3, l'égalité.** Le test exige `Math.floor(place mesurée) === place` pour chacun des 5 cas.
- Il vérifie aussi que le haut de 1.6 est à 20 px dans l'application et à 0 dans Chrome.

**A4, les constantes face à l'écran.** Pour chacun des quatre blocs, le test compare au calcul, par `assert.equal`, la largeur (`clientWidth` : 343, 293, 328 et 278 px) et la taille de police calculée (16 et 13,6 px).
- Il compare aussi la hauteur d'une ligne à 23,1875 et 19,703125 px, à 0,01 px près.

**A5, le crénage.** La mesure a confirmé le risque relevé par la revue : le crénage positif existe.
- Exemples : « f' » +0,056 em, « fU » +0,1 em, « fl » et « fb » +0,019 em, « fi » +0,01 em, « rv » +0,012 em, « t’ » +0,02 em.
- Relever la marge à la pire paire l'aurait portée à 12 %, et C33 aurait refusé des textes qui tiennent.
- Le crénage entre donc dans le calcul : une table `CRENAGE_POSITIF` porte les paires de 0,002 em ou plus, environ 120 paires sur 24 lignes de code, et la nouvelle fonction `largeurDuMorceau` les ajoute.
- La marge de 0,2 % ne couvre plus que les paires sous 0,002 em.
- La table des largeurs est l'arrondi au millième supérieur des largeurs exactes, à 10⁻⁶ près. Le test le vérifie (0 ≤ table − mesure ≤ 0,001).
- Les deux assertions demandées passent :
  - toutes les paires de la table (9 025) : aucune n'est plus large que le calcul ;
  - 400 phrases inventées et typographiées, aux 4 largeurs et aux 2 tailles, soit 3 200 mises en page : aucune n'est comptée trop court. Les phrases portent des traits d'union, des « », des fines, des apostrophes, des chiffres, « 49-3 », « et / ou », des parenthèses, « fi » et « fl ».

**A6, la source de C33.** Dans `FORMAT.md`, la colonne source dit maintenant « D-112 pour 375 × 667 ; 360 × 640 : lecture de l'équipe (D-186) ». Le commentaire de `ECRANS_DE_L_ENTREE_REVELEE` dit la même chose. L'entrée D-186 reste à écrire par vous.

**M1, deux coupes en trop.** Le calcul ne coupe plus à l'espace devant « / ) , . … », ni après un trait d'union en tête de mot. Le commentaire sur « 49-3 » est corrigé : le navigateur y coupe, le calcul non, donc il compte au pire.

**M2, les lettres d'Europe.** 56 lettres accentuées d'Europe sont vérifiées dans le navigateur. Deux sont plus larges que leur lettre de base, « ť » (0,344 em) et « ď » (0,57 em) : elles entrent dans la table. Le commentaire dit ce que deviennent les signes sans base : 0,929 em.

**M3, les signes absents de la police.** Chaque signe de la table et des lettres vérifiées est mesuré avec deux polices de repli (`monospace` et `serif`). Aucun n'est absent de la police.

**M4, les commentaires.** `textes-sans-base.test.ts` dit « 33 contrôles ». `src/serveur/textes.ts` dit « C1 à C29 et C33 » (ligne 6) et « C1 à C29, C31, C33 » (ligne 295).

**M5, l'endroit du constat.** Le type `Constat` (`ou`), la section C33 et `FORMAT.md` disent que l'endroit est l'écran trop petit, pas un champ.

**M6, `pretty` sous WebKit.** Rien n'est construit. **À vérifier sur un iPhone sous iOS 26, avant la fabrication de l'application qui embarque `text-wrap: pretty` sur `.lines` :** Répondre (2.3) et le texte du défi (1.2), au pire cas, ne doivent gagner aucune ligne et ne doivent pas défiler. Sous iOS 25 ou avant, la règle est sans effet.

**M7, la garde de `pretty`.** Un test du navigateur lit le style calculé d'un `span` de `.lines` sur l'écran 1.2 et exige « pretty ».

## Les contrôles, chiffres exacts

| Contrôle | Résultat |
|---|---|
| `npx tsc -p tsconfig.json`, puis `-p tsconfig.interface.json` | 0, 0 |
| `npm run -s controle` | code 0, « Contrôle : OK » ; `exemple.json` : 2 textes, OK ; `lot-test.json` (final) : 34 textes, OK |
| Tests sans base, `tests/regles`, `tests/interface` | 510 sur 510 |
| `legendes-app-store.test.ts` | 5 sur 5 |
| Navigateur `entree-place` | 4 sur 4 |
| Navigateur `entree` | 110 sur 110 |
| Navigateur `revelation` | 12 sur 12 |
| Navigateur `porte-web` | 70 sur 70 |
| Navigateur `reseau-place` | 11 sur 11 |
| Navigateur `repondre` | 35 sur 36 |

Le test qui tombe dans `repondre` est le même qu'avant : « Chrome : … chaque choix à la touche Espace, la main reste dessus ». J'avais montré au premier tour qu'il tombe aussi avec la feuille de style d'origine, et ces corrections ne touchent pas cet écran.

Aucun test avec base n'a tourné.

## La marge des vrais textes d'entrée

Elle est relevée par un script du bloc-notes, qui lit le lot avec le code du contrôle et n'écrit que des rangs et des nombres. Je n'ai pas ouvert le fichier. La marge de C33 compte la réserve de 4 px et le pseudo sur deux lignes :

| Rang | 375 × 667 | 360 × 640 |
|---|---|---|
| 1 | 44,1 px | 41,1 px |
| 2 | 44,1 px | 41,1 px |
| 3 | 24,4 px | **21,4 px** |

Recoupement avec la mesure de Contenu, en rajoutant la ligne du pseudo : les rangs 1 et 2 retrouvent ses chiffres (+72 et +69 px). Le rang 3 retrouve ses +49 px en 360 × 640. En 375 × 667, le calcul donne +52 px quand Contenu a mesuré +72 : il compte une petite ligne de plus que l'écran (19,7 px). C'est sans danger, mais montre qu'il compte large.

## Limites

- **La réserve de 4 px n'est pas mesurée.** C'est l'estimation de la revue (0,2 à 3 px). WebKit n'a toujours pas tourné.
- **Un pseudo peut encore prendre trois lignes.** C'est le cas de 24 signes de lettres très larges, par exemple deux mots de douze « W ». Le calcul suppose deux lignes au plus, le cas d'un vrai prénom et d'un vrai nom.
- **Le crénage est mesuré dans Chromium**, au canevas, avec le même moteur de formes que la page. Celui de WebKit n'est pas vu ; la réserve le couvre en partie.
- **Le crénage n'est compté que dans un mot.** Une paire de part et d'autre d'une coupe au trait d'union, comme « -Z » à +0,002 em, n'est pas comptée ; la marge la couvre. Aucune paire avec une espace n'a de crénage positif.
- **La garantie « jamais trop court » repose sur 3 200 mises en page et 9 025 paires**, pas sur une preuve. Les règles de coupe du navigateur sont reprises en partie de mémoire (LB13, LB20a).
- **Sur le seul pire cas inventé, le refus en 360 × 640 n'a plus que 5 px de jeu** (+1 px de marge en 375 × 667). Un vrai texte plus chargé que le rang 3, de 22 px ou plus, serait refusé en 360 × 640. C'est voulu, mais c'est une règle plus stricte que le plancher de D-112, d'où l'entrée D-186.
- **Ni Cohérence ni le Vérificateur n'ont relu ces corrections.**

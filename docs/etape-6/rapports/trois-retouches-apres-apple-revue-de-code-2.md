<!-- Seconde revue de code, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Trois retouches pour après la relecture d'Apple : la seconde revue de code

**Verdict : prêt à fusionner après la relecture d'Apple.** Aucun bloquant. Deux points à corriger avant de présenter « jamais compté trop court » comme acquis, et six mineurs.

Revue en lecture seule : rien lancé, rien modifié. Les chiffres rapportés (place de 266,859 et 263,859 px, marges de 21,4 à 44,1 px, résultats des tests) ne sont pas revérifiés.

Fichiers lus, sous `.claude/worktrees/agent-a4f9dc1447b555a6f/jeu/` :
- `src/serveur/controles-textes.ts` (C33 : lignes 510 à 646 ; l'appel vers 790)
- `tests/navigateur/entree-place.test.ts`
- `tests/navigateur/repondre.test.ts` (lignes 251 à 294)
- `public/style.css`, `public/ecrans/entree.js` (`dessinerRevele`, ligne 1043), `src/serveur/phrases.ts`, `src/serveur/config.ts:160`
- les tests sans base et `FORMAT.md` par le diff seulement (`(scratchpad) orch-c33-diff-2.patch`)

## Les constats de la première revue

| Constat | État | Ce qui le montre |
|---|---|---|
| A1, pseudo long | Fermé, avec une limite (m1) | Place mesurée avec un pseudo de 24 signes ; le test exige `pseudoAcceptable`, 24 signes et deux lignes à l'écran, pour les cinq cas. |
| A2, WebKit | Fermé par la réserve, pas par une mesure | `RESERVE_WEBKIT = 4`, ôtée dans `margeDeLEntreeRevelee`. WebKit n'a pas tourné. |
| A3, égalité | Fermé | `assert.equal(Math.floor(place), f.e.place)` sur les cinq cas ; haut de l'écran exigé à 20 px (application) et 0 (Chrome). |
| A4, constantes face à l'écran | Fermé | Largeur, taille de police et hauteur de ligne des quatre blocs comparées au calcul. |
| A5, crénage | **Fermé en partie** (R1) | Table des paires, 9 025 paires et 3 200 mises en page. Les lettres accentuées restent hors du contrôle. |
| A6, source de C33 | Fermé | `FORMAT.md` et le commentaire du code citent D-186 ; l'entrée existe en brouillon. |
| M1 à M5, M7 | Fermés | Vus dans le diff. |
| M6, `pretty` sous iOS 26 | Ouvert par nature | Inscrit dans D-186 point 4. |

## Bloquant

Aucun.

## À corriger

**R1. Le crénage n'est vérifié qu'entre signes de la table ; « f » devant une lettre accentuée échappe aux deux contrôles.**
- Où : `controles-textes.ts:578` et `entree-place.test.ts:175-176, 198-201`.
- `largeurDuMorceau` cherche la paire telle qu'écrite. « fè » n'est pas dans `CRENAGE_POSITIF`, donc le calcul compte zéro.
- Le test des paires ne parcourt que les signes de la table. Les 56 lettres accentuées n'y sont vérifiées que pour leur largeur.
- Les phrases inventées n'ont aucun « f » suivi d'un accent (« financement », « familles », « fiflff »).
- Hypothèse non mesurée : la table montre que « f » s'écarte des lettres hautes (« fb », « fl » : +0,019 em ; « fi » : +0,01 em). Une voyelle accentuée est haute, donc « fé », « fè », « fê », « fî » ont de bonnes chances d'être du même ordre.
- Scénario : « Lefèvre », « référendum », « conférence », « préférence ». À 16 px, +0,019 em fait 0,3 px par occurrence, quand la marge est d'environ 0,6 px par ligne. Deux occurrences sur une ligne pleine suffisent à compter une ligne de moins que l'écran (19,7 ou 23,2 px).
- Même trou pour les ligatures à trois signes (« ffi », « ffl » : « difficile », « office », « souffle ») : le test ne mesure que des paires, et « fiflff » ne contient ni l'une ni l'autre.
- Correction :
  1. Mesurer les paires sur la table plus les lettres vérifiées, dans les deux positions (environ 23 000 mesures).
  2. Ajouter à `CRENAGE_POSITIF` celles qui dépassent.
  3. Mesurer « ffi », « ffl », « ffb », « ffh » contre la somme de leurs paires.
  4. Ajouter aux mots inventés « Lefèvre », « référendum », « conférence », « difficile », « office », « souffle ».
- Pourquoi ce n'est pas bloquant : les trois vrais textes d'entrée ont été recoupés avec la mesure à l'écran de Contenu (le calcul y compte autant ou plus). Leur plus petite marge, 21,4 px, absorbe une petite ligne mal comptée.

**R2. Le test rouge de `repondre` : sans lien avec `9c2f4fd6`, mais pas prouvé sans lien avec la branche.**
- Le test : `repondre.test.ts:258`, variante Chrome. Après la touche Espace sur un choix de « Ton avis ? », la main doit rester sur le bouton.
- Il ne charge ni le contrôle des textes ni l'écran 1.6 : serveur simulé, écrans `avis` et `raison`.
- `9c2f4fd6` ne touche aucun fichier de `public/`. Le lien avec ce commit est exclu.
- `6107cb24` touchait `public/` : la feuille de style, et deux clés renommées. L'auteur a écarté la feuille de style, pas le renommage. À la lecture, ces clés ne servent qu'à la révélation, et la variante application du même test passe avec le même code : un lien est très peu probable.
- Correction : lancer ce seul test sur le commit parent de `6107cb24`. S'il tombe aussi, l'inscrire comme défaut à part : c'est la tenue du clavier dans Chrome, et une branche ne devrait pas fusionner sur un test rouge sans qu'il soit nommé.

## Mineur

**m1. Un pseudo peut prendre trois lignes, et D-186 ne le dit pas.**
- Vingt-quatre capitales larges (plus de 278 px, soit 0,72 em par signe en moyenne), ou une vingtaine d'émojis ou d'idéogrammes : `pseudoAcceptable` les accepte et compte des signes, pas des largeurs.
- Mes calculs sur deux vrais noms en capitales (« CHRISTOPHE MONTMORENCY », « GUILLAUME WOJCIECHOWSKI ») donnent 193 à 196 px, donc deux lignes.
- L'auteur le dit dans ses limites. À ajouter au point 5 de D-186 (« Ce qui reste »), qui écrit aujourd'hui « le calcul compte large » sans cette réserve.

**m2. Le test des paires accorde deux fois la marge.**
- `entree-place.test.ts:188` tolère par paire 0,2 % des deux signes. Dans un mot, chaque signe sert à deux paires, et le calcul n'a que 0,2 % une fois.
- Un mot dont toutes les paires s'écartent de 0,001 em serait compté trop court, de 0,02 px environ : sans effet réel.
- Version stricte : crénage mesuré (paire moins les deux signes mesurés) ≤ crénage de la table + 0,001 × la largeur des deux signes.

**m3. La réserve « pour WebKit » est aussi ôtée en 360 × 640, où tourne Chrome.**
- `margeDeLEntreeRevelee` l'ôte aux deux écrans. C'est prudent et sans effet sur les verdicts épinglés (−25 px avec, −21 sans).
- Le commentaire de `RESERVE_WEBKIT` et D-186 point 1 devraient le dire en une demi-phrase. Sinon, quelqu'un la retirera de 360 en croyant corriger.

**m4. Deux coupes que le calcul fait encore et pas le navigateur.**
- Après « ( » suivi d'une espace, et devant « ] ». Ce sont des fautes de frappe, pas des formes du lot.
- À ajouter à `COLLE_AU_MOT_D_AVANT` si l'on repasse sur R1.

**m5. Les quatre blocs ne sont pas vérifiés pour la graisse ni la police.**
- Le test compare largeur, taille et hauteur de ligne. Un `<b>` ajouté un jour dans « Ta raison… » (`.p b` existe, `style.css:132`) changerait les largeurs sans rien casser, hors des cinq cas.
- Une assertion `fontWeight === '400'` et aucun enfant élément suffirait.

**m6. `MESUREE` est recopiée à la main dans le test sans base.**
- `entree-place-sans-base.test.ts` porte 266,859375 et 263,859375. Le test du navigateur n'épingle que la partie entière.
- Si la fraction bouge, les trois chiffres « sur une ligne » peuvent bouger d'un px sans raison visible. À savoir, pas à corriger.

## Les réponses aux questions du brief

- **« Jamais compté trop court » est-il garanti ?** Non, pas au sens strict. Il est démontré sur les paires de la table et sur 3 200 mises en page dans Chromium. Il reste R1 (accents, ligatures à trois signes) et WebKit. L'arrondi au millième supérieur est sain : le test l'exige (0 ≤ table − mesure ≤ 0,001), et les lettres accentuées sont comparées à 0,0006 em près.
- **Le sens de l'erreur des coupes tient.** Le calcul coupe en moins d'endroits que le navigateur (tiret, « / », « 49-3 »), donc il compte au moins autant de lignes. Les deux coupes en trop de M1 sont retirées.
- **Les tests peuvent-ils échouer ?** Oui, tous ceux que j'ai lus. Les égalités sont exactes ; les listes vides (`absents`, `ecarts`, `depassees`, `courts`) sont gardées par un compte (9 025 paires par `table.length ** 2`, 3 200 essais). « Accepté ⇒ tient » n'est pas vide : le pire cas à ligne courte est accepté en 375 × 667 avec +1 px. Le test de `pretty` tombe si la règle disparaît.
- **La réserve est-elle appliquée une seule fois, au bon endroit ?** Oui. Elle n'existe que dans `margeDeLEntreeRevelee`, seule fonction que C33 appelle. `place` reste la mesure brute, verrouillée par l'égalité du test du navigateur et par `place === Math.floor(MESUREE)` : elle ne peut pas y être cachée une seconde fois. Aucun autre fichier de `src/`, `tests/`, `public/` ou `outils/` ne compare une hauteur à `place`. Seule nuance : m3.
- **Le test de `repondre` est-il sans lien ?** Avec `9c2f4fd6`, oui. Avec la branche entière, très probablement ; voir R2.
- **D-186 dit-il vrai sur le code ?** Oui, sur tout ce que j'ai pu comparer :
  - le refus au chargement et dans l'outil ;
  - les deux écrans, la zone sûre de 20 px ;
  - la plus longue raison, le pseudo de 24 signes sur deux lignes, le crénage, les 4 px ;
  - le constat qui ne porte que le nom de l'écran et un motif fixe ;
  - la levée de la réserve par une mesure, mot pour mot celle du commentaire ;
  - aucune migration ni calcul du portrait dans le diff ;
  - D-112 point 1, la note sous D-118 et D-181 point 6, cités exactement.
- **Deux précisions à apporter à D-186** : m1 (pseudo sur trois lignes) et m3 (réserve ôtée aussi pour Chrome). Le chiffre « 21 px » vient du rapport de l'auteur ; je ne l'ai pas vérifié.

## Décisions antérieures touchées

- **D-112** : appliquée, non modifiée. C33 reste plus strict que son plancher en 360 × 640 ; D-186 le dit.
- **D-186 (brouillon)** : conforme au code ; deux précisions proposées (m1, m3).
- **D-181 point 6, D-163, D-102 point 2** : respectées si rien ne part pendant la relecture.
- **D-126 point 5 e** : non concernée.

## Limites

- **Rien n'a tourné.** Le crénage de « f » devant un accent et les ligatures à trois signes sont des hypothèses tirées de la table, pas des mesures. Les règles de coupe d'Unicode sont citées de mémoire.
- **Je n'ai pas relu `docs/decisions.md` ni `docs/projet.md` en entier**, faute de temps : seulement D-186, et les passages de D-112, D-118 et D-181 qu'elle cite. D-165 n'a pas été ouverte.
- **`FORMAT.md` est sous `jeu/textes/`** : je n'en ai lu que la ligne du diff fourni.
- **La marge des vrais textes (21,4 px) n'est pas vérifiée.** Le classement de R1 en « à corriger » plutôt qu'en bloquant repose sur elle et sur le recoupement avec la mesure de Contenu.
- **Le test de `repondre` n'a pas été rejoué sur le commit de base** : R2 reste une probabilité, pas un fait.
- **WebKit n'est vu par aucun test** : ni la place, ni le crénage, ni la coupe en deux lignes du pseudo, ni `pretty`. La réserve de 4 px est une estimation.
- **Hors du calcul, comme avant** : le texte agrandi par le joueur, une police qui ne se charge pas, Chrome avec sa barre d'adresse en 360 de large (hauteur visible non mesurée, noté sous D-118).
- **À tester sur de vrais appareils :**
  - l'écran 1.6 sur un iPhone SE avec un invitant au pseudo de 24 signes, dont un en capitales et un avec émojis ;
  - Répondre et le texte du défi sous iOS 26 ;
  - 1.6 dans Chrome sur un Android de 360 de large, barre d'adresse visible.
